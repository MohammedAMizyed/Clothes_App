import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"
import likeIcon from "../assets/like.svg"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import ProductCard from "./ProductCard"

type Product = {
  id: number
  price: number | string
  main_image_url: string
  product_name: string
  is_favorite: boolean
}

type Props = {
  title: string
  data?: Product[]
  isLoading: boolean
  error: unknown
}

// Shared layout for the home-page product rows (recent / featured).
export default function ProductSection({ title, data, isLoading, error }: Props) {
  const { t } = useTranslation()

  return (
    <section className="container mx-auto max-w-[1350px] px-4">
      <div className="mb-4 flex items-center justify-between gap-4 sm:mb-6">
        <h2 className="text-lg font-bold text-[#1A1A1A] sm:text-[36px]">
          {title}
        </h2>
        <Link
          to="/products"
          className="shrink-0 text-sm text-[#006FFF] underline underline-offset-4 hover:opacity-80 sm:text-base"
        >
          {t("shop.seeMore")}
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className={`aspect-[3/4] animate-pulse rounded-2xl bg-neutral-200 ${i > 1 ? "hidden sm:block" : ""}`}
            />
          ))}
        </div>
      ) : error ? (
        <p className="py-10 text-center text-red-600">{t("error")}</p>
      ) : (
        <Carousel opts={{ align: "start" }} className="w-full">
          <CarouselContent className="-mx-1.5 select-none sm:-mx-2">
            {data?.map((item) => (
              <CarouselItem
                key={item.id}
                className="basis-1/2 px-1.5 sm:basis-1/3 sm:px-2 lg:basis-1/4"
              >
                <ProductCard
                  newPrice={item.price + " " + t("usa")}
                  oldPrice={t("shop.content.oldPrice")}
                  colors={t("shop.content.colors")}
                  urlImg={item.main_image_url}
                  plusSize={t("shop.content.headTitle")}
                  rate={t("shop.content.headNot")}
                  btnTitle={t("shop.content.btn")}
                  iconUrl={likeIcon}
                  discTitle={t(item.product_name)}
                  id={item.id}
                  isFavorite={item.is_favorite}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      )}
    </section>
  )
}
