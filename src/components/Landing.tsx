import landingImg from "../assets/9e2cfb595cf1b04ef3ea991f7a9905ff6b59b6d9 (1).jpg"
import { Button } from "./ui/button"
import cardIcon from "../assets/card.svg"
import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"
import { useCart } from "@/hooks/useMyCart"
import { Loader2, RefreshCw, Ruler, ShieldCheck, Sparkles, Truck } from "lucide-react"

export default function Landing() {
  const { data: myCart, status } = useCart()
  const { t } = useTranslation()
  const totalItems = myCart?.data.paymentSummary.totalItems

  const perks = [
    { icon: Ruler, title: t("perks.sizes"), sub: t("perks.sizesSub") },
    { icon: Truck, title: t("perks.shipping"), sub: t("perks.shippingSub") },
    { icon: RefreshCw, title: t("perks.returns"), sub: t("perks.returnsSub") },
    { icon: ShieldCheck, title: t("perks.secure"), sub: t("perks.secureSub") },
  ]

  return (
    <section className="mx-auto mt-4 w-full sm:container sm:mt-6 sm:px-4">
      {/* Hero */}
      <div className="relative mx-auto overflow-hidden sm:max-w-[1470px] sm:rounded-[32px]">
        <img
          className="animate-hero-zoom h-[72vh] min-h-[460px] w-full object-cover sm:h-[680px]"
          src={landingImg}
          alt={t("landing.title")}
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/10 via-black/35 to-black/75" />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-md animate-in fade-in slide-in-from-bottom-2 duration-700 sm:text-sm">
            <Sparkles className="size-4 text-[#FFB27D]" />
            {t("landing.eyebrow")}
          </span>
          <h1 className="max-w-[900px] text-[26px] leading-tight font-extrabold text-white drop-shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-700 sm:text-[52px]">
            {t("landing.title")}
          </h1>
          <p className="mt-4 max-w-[640px] text-sm font-medium text-[#FFFCF9]/90 animate-in fade-in slide-in-from-bottom-4 duration-1000 sm:mt-5 sm:text-xl">
            {t("landing.description")}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 animate-in fade-in slide-in-from-bottom-6 duration-1000 sm:mt-10">
            <Button
              asChild
              className="h-auto rounded-2xl bg-[#FFFCF9] px-9 py-3 text-base font-bold text-[#FF914C] shadow-xl shadow-black/20 transition-all hover:-translate-y-0.5 hover:bg-white sm:px-12 sm:py-4 sm:text-lg"
            >
              <Link to="/products">{t("landing.btn")}</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-auto rounded-2xl border-white/60 bg-white/10 px-7 py-3 text-base font-semibold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white/20 hover:text-white sm:px-9 sm:py-4 sm:text-lg"
            >
              <Link to="/sizing">{t("landing.btn2")}</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Perks bar */}
      <div className="relative z-10 mx-4 -mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-[#f2dfc7] bg-[#f2dfc7] shadow-xl shadow-[#c9a27a]/15 sm:mx-10 lg:grid-cols-4">
        {perks.map(({ icon: Icon, title, sub }) => (
          <div
            key={title}
            className="group flex items-center gap-3 bg-[#fffcf9] p-4 transition-colors hover:bg-[#fff6ee] sm:p-5"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[#FF914C]/10 text-[#FF914C] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 sm:size-12">
              <Icon className="size-5 sm:size-6" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold text-[#1A1A1A] sm:text-base">{title}</p>
              <p className="text-xs text-[#1A1A1A]/55 sm:text-sm">{sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Floating cart button */}
      <Link
        to="/shoppingCart"
        aria-label="Shopping cart"
        className="myShadow fixed bottom-6 left-5 z-40 rounded-full bg-white p-3 transition-transform hover:scale-110 sm:left-8"
      >
        <img src={cardIcon} alt="" />
        <span className="myShadow absolute -right-1 -top-1 flex min-w-6 items-center justify-center rounded-full bg-[#FF914C] px-1.5 py-0.5 text-[10px] font-bold text-white">
          {status === "pending" ? (
            <Loader2 className="size-3 animate-spin" />
          ) : (
            (totalItems ?? 0)
          )}
        </span>
      </Link>
    </section>
  )
}
