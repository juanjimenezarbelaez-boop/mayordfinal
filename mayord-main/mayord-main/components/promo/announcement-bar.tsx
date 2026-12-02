import Link from "next/link"
import type { Locale } from "@/lib/i18n"
import { PROMO_PATHS, priceLabel, promoEndShort } from "@/config/promo"

export default function AnnouncementBar({ locale }: { locale: Locale }) {
  const isEs = locale === "es"
  const price = priceLabel(locale).toUpperCase()

  return (
    <div className="bg-brand-orange text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center font-label text-xs sm:text-sm">
        <p className="font-bold tracking-wide text-pretty">
          {isEs
            ? `ESPECIAL DE DICIEMBRE: 4 LLANTAS NUEVAS INSTALADAS Y BALANCEADAS — ${price}`
            : `DECEMBER SPECIAL: 4 NEW TIRES INSTALLED & BALANCED — ${price}`}
          <span className="font-medium">
            {" · "}
            {isEs ? `Hasta el ${promoEndShort("es")}` : `Through ${promoEndShort("en")}.`}
          </span>
        </p>
        <div className="flex items-center gap-4">
          <Link
            prefetch={false}
            href={isEs ? `${PROMO_PATHS.es}#medidas` : `${PROMO_PATHS.en}#sizes`}
            className="font-bold underline underline-offset-4 hover:no-underline"
          >
            {isEs ? "Ver medidas" : "See sizes"}
          </Link>
          {!isEs && (
            <Link
              prefetch={false}
              href={PROMO_PATHS.es}
              hrefLang="es"
              lang="es"
              className="rounded-full border border-white/60 px-2 py-0.5 text-xs font-medium hover:bg-white/15"
            >
              Español
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
