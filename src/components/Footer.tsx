import FacebookIcon from "../assets/Capa_1.svg"
import InstagramIcon from "../assets/Group (1).svg"
import TikTokIcon from "../assets/Frame (5).svg"
import logo from "../assets/Frame 135 (1).svg"
import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"
import { ArrowUp, Mail, Phone } from "lucide-react"
import { useCategories } from "@/hooks/useCategories"
import { cn } from "@/lib/utils"

// TODO: put the store's real social profile links here (null = not linked yet).
const socials = [
  { name: "Facebook", icon: FacebookIcon, href: null as string | null },
  { name: "Instagram", icon: InstagramIcon, href: null as string | null },
  { name: "TikTok", icon: TikTokIcon, href: null as string | null },
]

// `static! right-auto!` undoes the global `li { position: relative; right: 20px }` in index.css.
const li = "static! right-auto!"
const link =
  "inline-block text-[#1A1A1A]/75 transition-all duration-200 hover:translate-x-0.5 hover:text-[#c2641f] rtl:hover:-translate-x-0.5"
const heading = "mb-4 text-base font-bold text-[#1A1A1A]"

export default function Footer() {
  const { data, isLoading, isError } = useCategories()
  const { t } = useTranslation()

  return (
    <footer className="relative mt-8 bg-[#E6D1B5] text-[#1A1A1A]">
      {/* brand accent strip */}
      <div aria-hidden className="h-2 bg-linear-to-r from-[#FFB27D] via-[#FF914C] to-[#FFB27D]" />

      <div className="pt-12 pb-6 sm:pt-14">
      <div className="container mx-auto px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          {/* Brand */}
          <div>
            <Link to="/" aria-label="home" className="inline-block transition-transform hover:scale-105">
              <img src={logo} alt="logo" />
            </Link>
            <p className="mt-4 max-w-[340px] text-sm leading-[1.8] text-[#1A1A1A]/80">
              {t("storeInfo.aboutStore")}
            </p>
            <p className="mt-6 mb-3 text-sm font-bold">{t("footer.followUs")}</p>
            <div className="flex gap-3">
              {socials.map((s) => {
                const cls =
                  "flex size-11 items-center justify-center rounded-2xl bg-[#fffcf9]/70 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md"
                const img = <img src={s.icon} alt="" className="size-6" />
                return s.href ? (
                  <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className={cls}>
                    {img}
                  </a>
                ) : (
                  <span key={s.name} aria-label={s.name} title={s.name} className={cls}>
                    {img}
                  </span>
                )
              })}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h2 className={heading}>{t("footer.sections")}</h2>
            <ul className="space-y-2.5 text-sm">
              {data?.map((category) => (
                <li key={category.id} className={li}>
                  <Link to={`/products?category=${category.id}`} className={link}>
                    {category.name}
                  </Link>
                </li>
              ))}
              {isLoading &&
                Array.from({ length: 4 }).map((_, i) => (
                  <li key={i} className={li}>
                    <div className="h-4 w-24 animate-pulse rounded bg-[#1A1A1A]/10" />
                  </li>
                ))}
              {isError && (
                <li className={li}>
                  <Link to="/products" className={link}>
                    {t("footer.products")}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h2 className={heading}>{t("footer.quickLinks")}</h2>
            <ul className="space-y-2.5 text-sm">
              <li className={li}><Link to="/products" className={link}>{t("footer.products")}</Link></li>
              <li className={li}><Link to="/sizing" className={link}>{t("footer.sizeGuide")}</Link></li>
              <li className={li}><Link to="/favorite" className={link}>{t("footer.favorites")}</Link></li>
              <li className={li}><Link to="/replacementAccording" className={link}>{t("footer.exchange")}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className={heading}>{t("footer.contactUs")}</h2>
            <ul className="space-y-3 text-sm">
              <li className={li}>
                <a href="mailto:alwaha@gmail.com" className={cn(link, "flex items-center gap-2")}>
                  <div className="flex size-8 items-center justify-center rounded-xl bg-[#fffcf9]/70">
                    <Mail className="size-4 text-[#c2641f]" />
                  </div>
                  alwaha@gmail.com
                </a>
              </li>
              <li className={li}>
                <a href="tel:+990120129129" className={cn(link, "flex items-center gap-2")}>
                  <div className="flex size-8 items-center justify-center rounded-xl bg-[#fffcf9]/70">
                    <Phone className="size-4 text-[#c2641f]" />
                  </div>
                  <bdi dir="ltr">+990 120 129 129</bdi>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col-reverse items-center justify-between gap-4 border-t border-[#1A1A1A]/10 pt-6 text-sm sm:flex-row">
          <p className="font-semibold text-[#1A1A1A]/70">
            {t("footer.copy", { year: new Date().getFullYear() })}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex cursor-pointer items-center gap-2 rounded-full bg-[#fffcf9]/70 px-4 py-2 font-semibold transition-all hover:bg-white hover:shadow-md"
          >
            {t("footer.backToTop")}
            <ArrowUp className="size-4 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
      </div>
    </footer>
  )
}
