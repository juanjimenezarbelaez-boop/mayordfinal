import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"
import PromoPage from "@/components/promo/promo-page"
import { PRICE, PRICE_NOTE, PROMO_PATHS } from "@/config/promo"

export const revalidate = 3600

export const metadata: Metadata = pageMetadata({
  title: `December Special: 4 New Tires Installed $${PRICE} | Mayo RD Tire Shop, Edgewater MD`,
  description: `4 new Vantage tires installed and balanced for $${PRICE} ${PRICE_NOTE} at Mayo RD Tire Shop in Edgewater, MD. Rim sizes 15 to 19, December only, while supplies last. Call 240-595-8547.`,
  path: PROMO_PATHS.en,
  absoluteTitle: true,
})

export default function DecemberSpecialPage() {
  return <PromoPage locale="en" />
}
