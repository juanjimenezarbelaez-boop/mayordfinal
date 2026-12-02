import Image from "next/image"
import Link from "next/link"
import { ChevronRight, Phone } from "lucide-react"
import { siteConfig } from "@/lib/data"
import type { Locale } from "@/lib/i18n"
import PhoneCallLink from "@/components/phone-call-link"
import { PROMO_PATHS, priceLabel } from "@/config/promo"

const copy = {
  en: {
    lines: ["4 NEW TIRES.", "INSTALLED & BALANCED."],
    subhead: "New Vantage tires, rim sizes 15 to 19. December only, while supplies last.",
    callCta: `CALL ${siteConfig.phone} — CONFIRM YOUR SIZE`,
    sizesCta: "SEE ELIGIBLE SIZES",
    sizesHref: `${PROMO_PATHS.en}#sizes`,
    alt: "Four new Vantage tires with a holiday bow at Mayo RD Tire Shop, Edgewater MD",
  },
  es: {
    lines: ["4 LLANTAS NUEVAS.", "INSTALADAS Y BALANCEADAS."],
    subhead: "Llantas Vantage nuevas, medidas de rin 15 a 19. Solo en diciembre, hasta agotar existencias.",
    callCta: `LLAME AL ${siteConfig.phone} — CONFIRME SU MEDIDA`,
    sizesCta: "VER MEDIDAS PARTICIPANTES",
    sizesHref: `${PROMO_PATHS.es}#medidas`,
    alt: "Cuatro llantas Vantage nuevas con moño navideño en Mayo RD Tire Shop, Edgewater MD",
  },
}

/** Price sticker shared by the home takeover and the promo pages. */
export function PriceSticker({ locale, className = "" }: { locale: Locale; className?: string }) {
  const [amount, ...note] = priceLabel(locale).toUpperCase().split(" ")
  return (
    <div
      className={`flex aspect-square w-36 sm:w-44 -rotate-6 flex-col items-center justify-center rounded-full border-4 border-dashed border-white/70 bg-brand-orange text-white shadow-2xl ring-8 ring-brand-orange ${className}`}
    >
      <span className="font-heading text-5xl sm:text-6xl font-bold leading-none">{amount}</span>
      <span className="mt-1 max-w-[80%] text-center font-label text-xs sm:text-sm font-bold leading-tight">
        {note.join(" ")}
      </span>
    </div>
  )
}

export default function PromoHero({
  locale = "en",
  as: Heading = "h1",
  showSizesCta = true,
}: {
  locale?: Locale
  as?: "h1" | "h2"
  showSizesCta?: boolean
}) {
  const t = copy[locale]
  const price = priceLabel(locale).toUpperCase()

  return (
    <section className="relative overflow-hidden pt-24 pb-28 lg:pt-36 lg:pb-40">
      <Image
        src="/images/december-special-4-tires.png"
        alt={t.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-right"
      />
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-brand-dark via-brand-dark/85 to-brand-dark/20" />
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-3xl">
          <Heading className="mb-6 font-heading text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl text-balance">
            {t.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <span className="block text-brand-orange">{price}.</span>
          </Heading>
          <p className="mb-10 max-w-2xl text-lg font-medium leading-relaxed text-brand-text sm:text-2xl text-pretty">
            {t.subhead}
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <PhoneCallLink
              label="promo_hero"
              className="flex items-center justify-center gap-2 rounded-lg bg-brand-orange px-6 py-4 font-label font-bold text-white transition-colors hover:bg-brand-orange-hover"
            >
              <Phone size={20} aria-hidden="true" />
              {t.callCta}
            </PhoneCallLink>
            {showSizesCta && (
              <Link
                prefetch={false}
                href={t.sizesHref}
                className="flex items-center justify-center gap-2 rounded-lg border-2 border-brand-text px-6 py-4 font-label font-bold text-brand-text transition-colors hover:border-brand-orange hover:text-brand-orange"
              >
                {t.sizesCta}
                <ChevronRight size={20} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
        <PriceSticker locale={locale} className="self-start lg:self-center" />
      </div>
    </section>
  )
}
