import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"
import PromoPage from "@/components/promo/promo-page"
import { PRICE, PRICE_NOTE_ES, PROMO_PATHS } from "@/config/promo"

export const revalidate = 3600

export const metadata: Metadata = pageMetadata({
  title: `Especial de Diciembre: 4 Llantas Nuevas Instaladas $${PRICE} | Mayo RD Tire Shop, Edgewater MD`,
  description: `4 llantas Vantage nuevas, instaladas y balanceadas por $${PRICE} ${PRICE_NOTE_ES} en Mayo RD Tire Shop, Edgewater, MD. Medidas de rin 15 a 19, solo en diciembre, hasta agotar existencias. Se habla español. Llame al 240-595-8547.`,
  path: PROMO_PATHS.es,
  absoluteTitle: true,
  locale: "es",
})

export default function EspecialDiciembrePage() {
  return <PromoPage locale="es" />
}
