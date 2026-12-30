import { PricingPage, pricingMeta } from "@/components/pricing-page";

export const metadata = pricingMeta("en");

export default function PricingRoute() {
  return <PricingPage locale="en" />;
}
