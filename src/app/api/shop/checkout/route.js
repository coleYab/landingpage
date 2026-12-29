import { NextResponse } from "next/server";
import { getUnitPricePence } from "@/data/shop-data";
import { getProductBySlug } from "@/lib/persistence";
import { getSiteUrl, getStripeClient, isStripeConfigured } from "@/lib/stripe";
import { fulfillShopCheckoutSession } from "@/lib/shop-fulfillment";

export async function POST(request) {
  try {
    const body = await request.json();
    const rawItems = Array.isArray(body?.items) ? body.items : [];
    const promoCode = typeof body?.promoCode === "string" ? body.promoCode.trim() : "";
    const digitalSupplyConsent = body?.digitalSupplyConsent === true;

    if (rawItems.length === 0) {
      return NextResponse.json(
        { success: false, error: "Your basket is empty." },
        { status: 400 }
      );
    }

    if (!digitalSupplyConsent) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Please tick the confirmation box to continue to checkout.",
        },
        { status: 400 }
      );
    }

    // Server-side catalog resolution: NEVER trust client prices
    const validatedItems = [];
    for (const raw of rawItems) {
      const product = await getProductBySlug(raw?.slug);
      if (!product) {
        return NextResponse.json(
          { success: false, error: `Unknown product SKU: ${raw?.slug}` },
          { status: 400 }
        );
      }
      const license = raw?.license === "team" ? "team" : "individual";
      const quantity = Math.max(1, Math.min(20, Number(raw?.quantity) || 1));
      const unitPricePence = getUnitPricePence(product, license);

      validatedItems.push({
        product,
        license,
        quantity,
        unitPricePence,
      });
    }

    const siteUrl = getSiteUrl(request);

    // Optional dev/test simulated checkout ONLY when explicitly enabled in non-prod
    if (!isStripeConfigured()) {
      if (
        process.env.NODE_ENV !== "production" &&
        process.env.ALLOW_TEST_CHECKOUT === "true"
      ) {
        const totalPence = validatedItems.reduce(
          (sum, i) => sum + i.unitPricePence * i.quantity,
          0
        );
        const testSessionId = `cs_test_sim_${Date.now()}`;
        await fulfillShopCheckoutSession(
          {
            id: testSessionId,
            currency: "gbp",
            amount_subtotal: totalPence,
            amount_total: totalPence,
            payment_status: "paid",
            payment_method_types: ["card"],
            customer_details: {
              email: body?.customerEmail || "test.buyer@axonovaconsulting.co.uk",
              name: body?.customerName || "Test Buyer",
            },
            metadata: {
              kind: "shop",
              itemsJson: JSON.stringify(
                validatedItems.map((i) => ({
                  slug: i.product.slug,
                  license: i.license,
                  quantity: i.quantity,
                }))
              ),
            },
          },
          siteUrl
        );
        return NextResponse.json({
          success: true,
          url: `${siteUrl}/shop/success?session_id=${testSessionId}`,
          sessionId: testSessionId,
          simulated: true,
        });
      }

      return NextResponse.json(
        {
          success: false,
          error:
            "Online payments are temporarily unavailable. Please try again shortly.",
        },
        { status: 503 }
      );
    }

    const stripe = getStripeClient();

    const line_items = validatedItems.map(({ product, license, quantity, unitPricePence }) => ({
      quantity,
      price_data: {
        currency: "gbp",
        unit_amount: unitPricePence,
        product_data: {
          name: `${product.title} (${license === "team" ? "Team Licence — up to 15 Staff" : "Individual Licence"})`,
          description: `${product.format} • ${product.functionArea} • Instant Digital Download`,
          metadata: {
            sku: product.sku,
            slug: product.slug,
            license,
          },
        },
      },
    }));

    let discounts;
    if (promoCode) {
      try {
        const promoList = await stripe.promotionCodes.list({
          code: promoCode,
          active: true,
          limit: 1,
        });
        if (promoList.data.length > 0) {
          discounts = [{ promotion_code: promoList.data[0].id }];
        }
      } catch (promoErr) {
        console.warn("Promo code lookup skipped:", promoErr?.message);
      }
    }

    const sessionParams = {
      mode: "payment",
      line_items,
      success_url: `${siteUrl}/shop/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/shop`,
      tax_id_collection: { enabled: true },
      billing_address_collection: "required",
      customer_creation: "always",
      custom_text: {
        submit: {
          message:
            "Digital items are available immediately after payment. See our Terms & Privacy Policy at axonovaconsulting.co.uk.",
        },
      },
      metadata: {
        kind: "shop",
        digitalSupplyConsent: "true",
        digitalSupplyConsentAt: new Date().toISOString(),
        itemsJson: JSON.stringify(
          validatedItems.map((i) => ({
            slug: i.product.slug,
            license: i.license,
            quantity: i.quantity,
          }))
        ),
      },
      ...(discounts ? { discounts } : { allow_promotion_codes: true }),
    };

    const session = await stripe.checkout.sessions.create(sessionParams);

    return NextResponse.json({
      success: true,
      url: session.url,
      sessionId: session.id,
    });
  } catch (err) {
    console.error("Shop checkout error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to initialize Stripe Checkout." },
      { status: 500 }
    );
  }
}
