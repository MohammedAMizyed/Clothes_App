import { useEffect, useState, type FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { useQueryClient } from "@tanstack/react-query"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Button } from "./ui/button"
import { cn } from "@/lib/utils"
import loginIcon from "../assets/loginAccount.svg"
import registerIcon from "../assets/addnewaccount.svg"
import logo from "../assets/Frame 135 (1).svg"
import logoAlt from "../assets/image 1 (1).svg"
import WorldIcon from "../assets/Group 2 (1).svg"
import HeartIcon from "../assets/Frame 555 (1).svg"
import SearchIcon from "../assets/Frame 271 (1).svg"
import ListIcon from "../assets/Group 15 (1).svg"
import profileImg from "../assets/profiel.svg"

const menuItem =
  "group/item flex h-11 w-full cursor-pointer items-center gap-2 px-4 text-start text-[15px] font-semibold text-[#1A1A1A] transition-all duration-200 hover:bg-[#fff1e6] hover:ps-6 hover:text-[#FF914C]"

const iconBtn =
  "group/icon flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fff1e6] active:scale-95"

/** Avatar + "Hi, Mohammed" greeting. */
function Greeting({ compact = false }: { compact?: boolean }) {
  const { t, i18n } = useTranslation()
  const initial = i18n.language === "ar" ? "م" : "M"
  return (
    <div className="flex items-center gap-2 select-none">
      <span className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#FFB27D] to-[#FF6B2C] text-sm font-extrabold text-white shadow-md shadow-[#FF914C]/40">
        {initial}
        <span className="absolute -bottom-0.5 -end-0.5 size-3 rounded-full border-2 border-[#fffcf9] bg-emerald-500" />
      </span>
      <div className="leading-tight">
        <p className="bg-linear-to-r from-[#FF6B2C] to-[#c9732f] bg-clip-text text-[15px] font-extrabold text-transparent">
          {t("header.greeting")}
        </p>
        {!compact && (
          <p className="text-[11px] font-medium text-[#1A1A1A]/60">
            {t("header.welcome")}
          </p>
        )}
      </div>
    </div>
  )
}

export default function Header() {
  const { t, i18n } = useTranslation()
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [search, setSearch] = useState("")
  const [scrolled, setScrolled] = useState(false)
  const isLoggedIn = Boolean(localStorage.getItem("accessToken"))
  const isAr = i18n.language === "ar"

  // Compact header + stronger shadow once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  async function handleChangeLang() {
    // Change the language FIRST, then refetch, so requests use the new Accept-Language.
    await i18n.changeLanguage(isAr ? "en" : "ar")
    queryClient.invalidateQueries()
  }

  function handleLogOut() {
    localStorage.removeItem("accessToken")
    queryClient.clear() // drop the previous user's cart/profile from cache
    window.location.assign("/")
  }

  function handleSearch(e: FormEvent) {
    e.preventDefault()
    const q = search.trim()
    setMenuOpen(false)
    navigate(q ? `/products?search=${encodeURIComponent(q)}` : "/products")
  }

  const close = () => setMenuOpen(false)

  const accountLinks = isLoggedIn ? (
    <>
      <Link to="/shoppingCart" onClick={close} className={menuItem}>
        {t("My Orders")}
      </Link>
      <Link to="/profile" onClick={close} className={menuItem}>
        {t("My Profile")}
      </Link>
      <button
        type="button"
        onClick={handleLogOut}
        className={cn(
          menuItem,
          "border-t border-[#f3e0c8] text-red-600 hover:bg-red-50 hover:text-red-600",
        )}
      >
        {t("Log Out")}
      </button>
    </>
  ) : (
    <>
      <Link to="/login" onClick={close} className={menuItem}>
        <img src={loginIcon} alt="" className="size-5" />
        {t("login")}
      </Link>
      <Link to="/signup" onClick={close} className={menuItem}>
        <img src={registerIcon} alt="" className="size-5" />
        {t("addAccount")}
      </Link>
    </>
  )

  const searchForm = (
    <form onSubmit={handleSearch} role="search" className="group/search relative w-full">
      <button
        type="submit"
        aria-label={t("header.search")}
        className="absolute inset-y-0 start-0 flex items-center ps-3 transition-transform duration-200 group-focus-within/search:scale-110"
      >
        <img src={SearchIcon} alt="" className="size-5" />
      </button>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={t("header.search")}
        type="search"
        className="h-11 w-full rounded-[15px] border border-[#e3d3bf] bg-white/80 ps-10 pe-3 text-sm shadow-none! outline-none transition-all duration-300 placeholder:text-[#1A1A1A]/50 hover:border-[#d9b998] focus:border-[#FF914C] focus:bg-white focus:ring-4 focus:ring-[#FF914C]/15"
      />
    </form>
  )

  const langButton = (
    <button
      type="button"
      onClick={handleChangeLang}
      aria-label={t("changeLang")}
      className={cn(iconBtn, "w-auto gap-1 px-2 text-sm font-bold")}
    >
      <img
        src={WorldIcon}
        alt=""
        className="size-5 transition-transform duration-500 group-hover/icon:rotate-180"
      />
      {isAr ? "EN" : "AR"}
    </button>
  )

  return (
    <header
      className={cn(
        "sticky top-[env(safe-area-inset-top,0px)] z-50 w-full transition-[padding] duration-300 animate-in fade-in slide-in-from-top-4",
        scrolled ? "pt-1.5" : "pt-3",
      )}
    >
      <div className="container mx-auto px-3 sm:px-4">
        <nav
          className={cn(
            "relative flex items-center justify-between gap-4 overflow-hidden rounded-[14px] border border-[#f2dfc7] px-4 backdrop-blur-md transition-all duration-300 sm:rounded-[25px] sm:px-5",
            scrolled
              ? "bg-[#fffcf9]/85 py-1.5 shadow-[0_8px_30px_-8px_rgba(255,145,76,0.35)]"
              : "myShadow bg-[#fffcf9] py-2",
          )}
        >
          {/* Accent line that grows when scrolled */}
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-center bg-linear-to-r from-transparent via-[#FF914C] to-transparent transition-transform duration-500",
              scrolled ? "scale-x-100" : "scale-x-0",
            )}
          />

          {/* ---------- Mobile ---------- */}
          <div className="flex items-center gap-3 sm:hidden">
            <Link to="/" aria-label={t("gotohome")} className="select-none transition-transform hover:scale-110">
              <img src={logoAlt} className="h-[22px] w-auto" alt="logo" />
            </Link>
            <span className="bg-linear-to-r from-[#FF6B2C] to-[#c9732f] bg-clip-text text-sm font-extrabold text-transparent">
              {t("header.greeting")}
            </span>
          </div>

          <div className="flex items-center gap-1 sm:hidden">
            {langButton}
            <Popover open={menuOpen} onOpenChange={setMenuOpen}>
              <PopoverTrigger aria-label="Menu" className={iconBtn}>
                <img
                  src={ListIcon}
                  alt=""
                  className={cn("transition-transform duration-300", menuOpen && "rotate-90")}
                />
              </PopoverTrigger>
              <PopoverContent
                align="end"
                sideOffset={12}
                className="w-64 overflow-hidden rounded-2xl border-2 border-[#f3e0c8] bg-[#fffcf9] p-0 shadow-xl"
              >
                <div className="bg-linear-to-br from-[#fff1e6] to-[#fffcf9] p-3">
                  <Greeting />
                </div>
                <div className="border-y border-[#f3e0c8] p-3">{searchForm}</div>
                <Link to="/favorite" onClick={close} className={menuItem}>
                  <img src={HeartIcon} alt="" className="size-5" />
                  {t("Go to Favorite page")}
                </Link>
                <div className="border-t border-[#f3e0c8]">{accountLinks}</div>
              </PopoverContent>
            </Popover>
          </div>

          {/* ---------- Desktop ---------- */}
          <div className="hidden flex-1 items-center gap-1.5 sm:flex">
            <Tooltip>
              <TooltipTrigger asChild>{langButton}</TooltipTrigger>
              <TooltipContent>{t("changeLang")}</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Link to="/favorite" aria-label={t("Go to Favorite page")} className={iconBtn}>
                  <img
                    src={HeartIcon}
                    alt=""
                    className="transition-transform duration-300 group-hover/icon:scale-125"
                  />
                </Link>
              </TooltipTrigger>
              <TooltipContent>{t("Go to Favorite page")}</TooltipContent>
            </Tooltip>

            <div className="w-full max-w-[260px]">{searchForm}</div>
          </div>

          <div className="hidden shrink-0 select-none justify-center sm:flex">
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  to="/"
                  aria-label={t("gotohome")}
                  className="transition-transform duration-300 hover:scale-105"
                >
                  <img
                    src={logo}
                    alt="logo"
                    className={cn("transition-all duration-300", scrolled ? "h-9" : "h-11")}
                  />
                </Link>
              </TooltipTrigger>
              <TooltipContent>{t("gotohome")}</TooltipContent>
            </Tooltip>
          </div>

          <div className="hidden flex-1 items-center justify-end gap-3 sm:flex">
            <div className="hidden lg:block">
              <Greeting compact={scrolled} />
            </div>

            {isLoggedIn ? (
              <Popover>
                <PopoverTrigger
                  aria-label={t("My Profile")}
                  className="cursor-pointer rounded-full ring-2 ring-transparent ring-offset-2 ring-offset-[#fffcf9] transition-all duration-300 hover:scale-105 hover:ring-[#FF914C]"
                >
                  <img src={profileImg} alt="" />
                </PopoverTrigger>
                <PopoverContent
                  align="end"
                  sideOffset={12}
                  className="w-56 overflow-hidden rounded-2xl border-2 border-[#f3e0c8] bg-[#fffcf9] p-0 shadow-xl"
                >
                  <div className="bg-linear-to-br from-[#fff1e6] to-[#fffcf9] p-3 lg:hidden">
                    <Greeting />
                  </div>
                  {accountLinks}
                </PopoverContent>
              </Popover>
            ) : (
              <div className="flex gap-2">
                <Button
                  asChild
                  className="h-11 rounded-[14px] border border-[#f2dfc7] bg-white text-[16px] font-bold text-[#ff914c] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fff5ec] hover:shadow-md active:translate-y-0"
                >
                  <Link to="/login">{t("header.btn2")}</Link>
                </Button>
                <Button
                  asChild
                  className="group/shine relative h-11 overflow-hidden rounded-[14px] bg-linear-to-r from-[#FFA25F] to-[#FF7A2F] text-[16px] font-bold text-white shadow-md shadow-[#FF914C]/40 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#FF914C]/50 active:translate-y-0"
                >
                  <Link to="/signup">
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-y-0 -start-full w-1/2 -skew-x-12 bg-white/35 transition-all duration-700 group-hover/shine:start-[150%]"
                    />
                    <span className="relative">{t("header.btn1")}</span>
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}
