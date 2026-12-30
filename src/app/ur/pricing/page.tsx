import { PricingPage, pricingMeta } from "@/components/pricing-page";

export const metadata = pricingMeta("ur");

export default function UrduPricingRoute() {
  return <PricingPage locale="ur" />;
}
