import { useMemo, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { ChevronRight, SlidersHorizontal, X } from "lucide-react"
import ProductCard from "@/components/ProductCard"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { useCategories } from "@/hooks/useCategories"
import { useProducts } from "@/hooks/useProducts"
import { useSizing } from "@/hooks/useSizeing"
import { cn } from "@/lib/utils"
import shoppingImg from "../assets/landingShoppingPage.svg"
import likeIcon from "../assets/like.svg"

const toNumber = (v: string | null) => {
  const n = Number(v)
  return v && Number.isInteger(n) && n > 0 ? n : undefined
}

const chip =
  "cursor-pointer rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200"
const chipOn = "border-[#FF914C] bg-[#FF914C] text-white shadow-md shadow-[#FF914C]/30"
const chipOff =
  "border-[#e3d3bf] bg-white text-[#1A1A1A] hover:border-[#FF914C] hover:text-[#FF914C]"

export default function Products() {
  const { t } = useTranslation()
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)

  // Filters live in the URL (?category=2&size=3&plus=1&search=abaya) so they can be
  // shared, bookmarked and used in marketing links.
  const category = toNumber(params.get("category"))
  const size = toNumber(params.get("size"))
  const plus = params.get("plus") === "1"
  const search = params.get("search")?.trim() ?? ""

  const setParam = (key: string, value?: string | number | false) => {
    const next = new URLSearchParams(params)
    if (value === undefined || value === false || value === "") next.delete(key)
    else next.set(key, String(value))
    setParams(next, { replace: true })
  }
  const clearAll = () => setParams({}, { replace: true })
  const hasFilters = Boolean(category || size || plus || search)

  const categories = useCategories()
  const sizes = useSizing()
  const products = useProducts(category, size, plus || undefined)

  // The API has no search param yet -> filter by name on the client.
  const visible = useMemo(() => {
    const list = products.data ?? []
    if (!search) return list
    const q = search.toLowerCase()
    return list.filter((p) =>
      `${p.product_name} ${p.name}`.toLowerCase().includes(q),
    )
  }, [products.data, search])

  const filters = (
    <div className="space-y-2">
      <Accordion type="multiple" defaultValue={["cat", "size"]}>
        <AccordionItem value="cat" className="border-[#ead9c4]">
          <AccordionTrigger className="cursor-pointer text-lg font-semibold data-[state=open]:text-[#FF914C]">
            {t("Our available items")}
          </AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setParam("category")}
                className={cn(chip, !category ? chipOn : chipOff)}
              >
                {t("shopping.allCategories")}
              </button>
              {categories.data?.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={category === c.id}
                  onClick={() => setParam("category", c.id)}
                  className={cn(chip, category === c.id ? chipOn : chipOff)}
                >
                  {c.name}
                </button>
              ))}
              {categories.isLoading &&
                Array.from({ length: 4 }).map((_, i) => (
                  <span key={i} className="h-8 w-20 animate-pulse rounded-full bg-neutral-200" />
                ))}
            </div>
            {categories.isError && (
              <p className="mt-2 text-sm text-red-600">{t("error")}</p>
            )}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="size" className="border-[#ead9c4]">
          <AccordionTrigger className="cursor-pointer text-lg font-semibold data-[state=open]:text-[#FF914C]">
            {t("Dimensions for weights")}
          </AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-wrap gap-2">
              {sizes.data?.map((s) =>
                s.code === "free-size" ? (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setParam("size")}
                    className={cn(chip, !size ? chipOn : chipOff)}
                  >
                    {t("free_size")}
                  </button>
                ) : (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={size === s.id}
                    onClick={() => setParam("size", s.id)}
                    className={cn(chip, size === s.id ? chipOn : chipOff)}
                  >
                    {s.code}
                    <span className="ms-1 text-xs opacity-70">({s.weight})</span>
                  </button>
                ),
              )}
              {sizes.isLoading &&
                Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="h-8 w-14 animate-pulse rounded-full bg-neutral-200" />
                ))}
            </div>
            {sizes.isError && <p className="mt-2 text-sm text-red-600">{t("error")}</p>}
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <label className="flex cursor-pointer items-center gap-3 rounded-xl px-1 py-2 text-lg font-medium">
        <input
          type="checkbox"
          checked={plus}
          onChange={(e) => setParam("plus", e.target.checked && "1")}
          className="size-5 cursor-pointer accent-[#FF914C] shadow-none!"
        />
        {t("plus size")}
      </label>

      <div className="rounded-2xl bg-linear-to-br from-[#fff1e6] to-[#fffcf9] p-4">
        <p className="mb-3 text-sm font-semibold">
          {t("Now you can know your exact size easily")}
        </p>
        <Button
          asChild
          className="h-10 w-full rounded-full bg-[#FF914C] font-medium text-white shadow-md shadow-[#FF914C]/30 hover:bg-[#f57f35]"
        >
          <Link to="/sizing">{t("Add my size")}</Link>
        </Button>
      </div>

      {hasFilters && (
        <Button
          variant="outline"
          onClick={clearAll}
          className="h-10 w-full cursor-pointer rounded-full border-[#e3d3bf] text-[#1A1A1A] hover:border-[#FF914C] hover:text-[#FF914C]"
        >
          <X className="size-4" />
          {t("shopping.clear")}
        </Button>
      )}
    </div>
  )

  let content
  if (products.isLoading) {
    content = (
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="aspect-[3/4] animate-pulse rounded-2xl bg-neutral-200" />
        ))}
      </div>
    )
  } else if (products.isError) {
    content = (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
        <p className="font-semibold text-red-700">{t("error")}</p>
        <Button
          onClick={() => products.refetch()}
          className="mt-4 cursor-pointer rounded-full bg-[#FF914C] hover:bg-[#f57f35]"
        >
          {t("shopping.retry")}
        </Button>
      </div>
    )
  } else if (visible.length === 0) {
    content = (
      <div className="rounded-2xl border border-dashed border-[#e3d3bf] p-10 text-center">
        <p className="text-lg font-semibold text-[#1A1A1A]/70">
          {plus
            ? t("There is no products with plus size")
            : size
              ? t("There is no products in this size")
              : category
                ? t("There Are No Products In This Category")
                : t("shopping.noResults")}
        </p>
        {hasFilters && (
          <Button
            variant="outline"
            onClick={clearAll}
            className="mt-4 cursor-pointer rounded-full"
          >
            {t("shopping.clear")}
          </Button>
        )}
      </div>
    )
  } else {
    content = (
      <div className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3">
        {visible.map((item) => (
          <ProductCard
            key={item.id}
            id={item.id}
            isPlus={item.has_plus_size}
            newPrice={item.price + " " + t("usa")}
            oldPrice={t("shop.content.oldPrice")}
            colors={t("shop.content.colors")}
            urlImg={item.main_image_url}
            plusSize={t("shop.content.headTitle")}
            rate={t("shop.content.headNot")}
            btnTitle={t("shop.content.btn")}
            iconUrl={likeIcon}
            discTitle={item.product_name}
            isFavorite={item.is_favorite}
          />
        ))}
      </div>
    )
  }

  return (
    <>
      {/* Hero */}
      <section className="container mx-auto mt-4 px-4">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl">
          <img
            src={shoppingImg}
            alt=""
            className="h-[180px] w-full object-cover sm:h-[360px]"
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-[#FFFCF9]">
            <h1 className="text-xl font-bold sm:text-[44px]">{t("shopping.title")}</h1>
            <p className="mt-2 text-sm font-medium sm:mt-4 sm:text-2xl">
              {t("shopping.description")}
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-20">
        {/* Breadcrumb */}
        <nav aria-label="breadcrumb" className="my-6 flex items-center gap-1 text-base sm:text-lg">
          <Link to="/" className="text-[#1A1A1A]/60 transition-colors hover:text-[#FF914C]">
            {t("home")}
          </Link>
          <ChevronRight className="size-4 text-[#1A1A1A]/40 rtl:rotate-180" />
          <span className="font-bold">{t("shopping.products")}</span>
        </nav>

        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Sidebar (desktop) */}
          <aside className="hidden w-72 shrink-0 lg:block">
            <div className="sticky top-28 rounded-3xl border border-[#f2dfc7] bg-white/60 p-5">
              <h2 className="mb-2 flex items-center gap-2 text-xl font-bold">
                <SlidersHorizontal className="size-5 text-[#FF914C]" />
                {t("filter by")}
              </h2>
              {filters}
            </div>
          </aside>

          <main className="min-w-0 flex-1">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold sm:text-3xl">
                  {search ? t("shopping.searchFor", { q: search }) : t("shopping.head")}
                </h2>
                {products.isSuccess && (
                  <p className="mt-1 text-sm text-[#1A1A1A]/60">
                    {t("shopping.results", { count: visible.length })}
                  </p>
                )}
              </div>
              <Button
                variant="outline"
                onClick={() => setFiltersOpen((o) => !o)}
                aria-expanded={filtersOpen}
                className="cursor-pointer rounded-full border-[#e3d3bf] lg:hidden"
              >
                <SlidersHorizontal className="size-4 text-[#FF914C]" />
                {t("filter by")}
                {hasFilters && <span className="size-2 rounded-full bg-[#FF914C]" />}
              </Button>
            </div>

            {/* Filters (mobile / tablet) */}
            {filtersOpen && (
              <div className="mb-6 rounded-3xl border border-[#f2dfc7] bg-white/60 p-4 animate-in fade-in slide-in-from-top-2 lg:hidden">
                {filters}
                <Button
                  onClick={() => setFiltersOpen(false)}
                  className="mt-3 h-11 w-full cursor-pointer rounded-full bg-[#FF914C] hover:bg-[#f57f35]"
                >
                  {t("shopping.showResults")}
                </Button>
              </div>
            )}

            {content}
          </main>
        </div>
      </div>
    </>
  )
}
