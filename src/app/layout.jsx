import "./globals.scss";
import { Manrope, Sora } from "next/font/google";
import { ToastContainer } from "react-toastify";
import ContextProvider from "@/context/ContextProvider";
import CartDrawer from "@/components/shop/CartDrawer";
import CookieConsentBanner from "@/components/common/CookieConsentBanner";

const manrope = Manrope({
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--tp-ff-body",
});

const sora = Sora({
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--tp-ff-heading",
});

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://axonovaconsulting.co.uk"
  ),
  title: {
    default:
      "Axonova Consulting – Practical AI Academy, Strategy, Digital Shop & Automations",
    template: "%s | Axonova Consulting",
  },
  description:
    "Axonova Consulting helps UK & global organisations adopt AI with clarity and confidence through the Axonova AI Academy of London, practical AI consulting, workflow automations, digital prompt libraries, and executive coaching.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" suppressHydrationWarning={true}>
      <body className={`${manrope.variable} ${sora.variable}`}>
        <ContextProvider>
          {children}
          <CartDrawer />
          <CookieConsentBanner />
          <ToastContainer position="bottom-right" style={{ bottom: "92px" }} />
        </ContextProvider>
      </body>
    </html>
  );
}
