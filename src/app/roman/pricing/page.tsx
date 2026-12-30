import { PricingPage, pricingMeta } from "@/components/pricing-page";

export const metadata = pricingMeta("roman");

export default function RomanPricingRoute() {
  return <PricingPage locale="roman" />;
}
