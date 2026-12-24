import fs from "fs/promises";
import path from "path";
import { SHOP_PRODUCTS } from "../src/data/shop-data.js";
import { generateDigitalProductPdf } from "../src/lib/pdf.js";

async function main() {
  const productsDir = path.join(process.cwd(), "storage", "products");
  const leadMagnetsDir = path.join(process.cwd(), "storage", "lead-magnets");

  await fs.mkdir(productsDir, { recursive: true });
  await fs.mkdir(leadMagnetsDir, { recursive: true });

  for (const product of SHOP_PRODUCTS) {
    const pdfBytes = await generateDigitalProductPdf({
      title: product.title,
      format: product.format,
      functionArea: product.functionArea,
      shortDescription: product.shortDescription,
      sampleTitle: product.sampleTitle,
      sampleBody: product.sampleBody,
      highlights: product.highlights,
    });
    const outPath = path.join(productsDir, product.storageKey);
    await fs.writeFile(outPath, pdfBytes);
    console.log("Generated private product:", outPath);
  }

  const starterPackBytes = await generateDigitalProductPdf({
    title: "Axonova Free Starter HR & Leadership AI Prompt Pack",
    format: "Prompt Pack",
    functionArea: "HR & Leadership",
    shortDescription:
      "12 vetted, UK-GDPR-safe prompts to save 2+ hours weekly across HR policy summaries, structured interview rubrics, meeting synthesis, and AI change messaging.",
    sampleTitle: "Starter Prompt #1: UK-GDPR-Safe Policy Briefing",
    sampleBody:
      "Act as a UK People Partner. Convert the attached anonymised draft policy [PASTE_POLICY_WITHOUT_NAMES] into a 5-bullet employee FAQ plus a 3-point manager checklist...",
    highlights: [
      "Data-minimisation & UK GDPR prompt hygiene checklist",
      "4 HR & Talent Acquisition starter prompts",
      "4 Manager productivity & meeting synthesis prompts",
      "4 Executive AI governance & change communication prompts",
    ],
  });
  const starterPath = path.join(leadMagnetsDir, "hr-starter-prompt-pack.pdf");
  await fs.writeFile(starterPath, starterPackBytes);
  console.log("Generated private lead magnet:", starterPath);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
