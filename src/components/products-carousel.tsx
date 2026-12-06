import { useTranslation } from "react-i18next"
import { Button } from "./ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { Link } from "react-router-dom"
// Imported (not string paths) so Vite bundles them - "../../src/assets/..." breaks in production.
import img1 from "../assets/2d1972ff4929dbf8abc101328c5a2d4d29085e61 (1).jpg"
import img2 from "../assets/5bca1585016a940aab1ba1adf8f2f2eb34ed41d6 (1).jpg"
import img3 from "../assets/9dec17673afe033eacc3cfa62dc435f0f02432fd (1).jpg"
import img4 from "../assets/70ecfa26776f7e24647dad77d130671d8cb3e762 (1).jpg"
import img5 from "../assets/f86d3f4a53e2edee6fee0e4be6886c2b65edb4ef (1).jpg"

export function CarouselProducts() {
  const { t } = useTranslation()
  const categories = [
    { id: 1, url: img1, title: t("carousel.title") },
    { id: 2, url: img2, title: t("carousel.title2") },
    { id: 3, url: img3, title: t("carousel.title3") },
    { id: 4, url: img4, title: t("carousel.title4") },
    { id: 5, url: img5, title: t("carousel.title5") },
  ]

  return (
    <section className="container mx-auto px-4">
      <Carousel opts={{ align: "start" }} className="w-full">
        <CarouselContent className="-mx-1.5 select-none sm:-mx-2">
          {categories.map((box) => (
            <CarouselItem
              key={box.id}
              className="basis-1/2 px-1.5 sm:basis-1/3 sm:px-2 lg:basis-1/4"
            >
              <Link
                to="/products"
                className="group relative block overflow-hidden rounded-2xl"
              >
                <img
                  className="aspect-[3/4] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  src={box.url}
                  alt={box.title}
                />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-3 text-center">
                  <p className="text-sm font-bold text-[#FFFCF9] sm:text-[26px] sm:font-medium">
                    {box.title}
                  </p>
                  <Button
                    asChild
                    className="h-auto rounded-2xl bg-[#FFFCF9] px-4 py-1.5 text-xs font-semibold text-[#FF914C] hover:bg-[#e8e6e6] sm:px-5 sm:py-3 sm:text-lg"
                  >
                    <span>{t("carousel.ptn")}</span>
                  </Button>
                </div>
              </Link>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  )
}
