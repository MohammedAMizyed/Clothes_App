import landingImg from "../assets/9e2cfb595cf1b04ef3ea991f7a9905ff6b59b6d9 (1).jpg"
import { Button } from "./ui/button"
import cardIcon from "../assets/card.svg"
import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"
import { useCart } from "@/hooks/useMyCart"
import { Loader2 } from "lucide-react"

export default function Landing() {
  const { data: myCart, status } = useCart()
  const { t } = useTranslation()
  const totalItems = myCart?.data.paymentSummary.totalItems

  return (
    <section className="mx-auto mt-4 w-full sm:container sm:mt-8 sm:px-4">
      <div className="relative mx-auto overflow-hidden sm:max-w-[1470px] sm:rounded-3xl">
        <img
          className="h-[70vh] w-full object-cover sm:h-[720px]"
          src={landingImg}
          alt={t("landing.title")}
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/10 via-black/35 to-black/70" />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <h1 className="max-w-[900px] text-2xl font-extrabold leading-tight text-white sm:text-[50px]">
            {t("landing.title")}
          </h1>
          <p className="mt-4 max-w-[700px] text-sm font-medium text-[#FFFCF9] sm:mt-6 sm:text-[20px]">
            {t("landing.description")}
          </p>

          <Button
            asChild
            className="mt-6 h-auto rounded-2xl bg-[#FFFCF9] px-10 py-3 text-sm font-medium uppercase text-[#FF914C] hover:bg-white sm:mt-10 sm:py-4 sm:text-[18px]"
          >
            <Link to="/products">{t("landing.btn")}</Link>
          </Button>
        </div>
      </div>

      {/* Floating cart button */}
      <Link
        to="/shoppingCart"
        aria-label="Shopping cart"
        className="myShadow fixed bottom-6 left-5 z-40 rounded-full bg-white p-3 transition-transform hover:scale-105 sm:left-8"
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
