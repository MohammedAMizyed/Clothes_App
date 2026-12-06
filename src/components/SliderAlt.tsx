import SwiperSpace from "./SwiperSpace"
import { useTranslation } from "react-i18next"

export default function SliderAlt() {
  const { t } = useTranslation()
  return (
    <section className="container mx-auto px-4">
      <h2 className="mx-auto max-w-[1150px] text-center text-lg font-bold text-[#1A1A1A] sm:text-[40px]">
        {t("swipe.title")}
      </h2>
      <p className="mx-auto mt-2 max-w-[1050px] text-center text-sm text-[#1A1A1A] sm:mt-4 sm:text-[20px] sm:font-medium">
        {t("swipe.disc")}
      </p>
      <div className="mt-6">
        <SwiperSpace />
      </div>
    </section>
  )
}
