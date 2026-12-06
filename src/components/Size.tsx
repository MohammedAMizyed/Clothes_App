import sizeImg from "../assets/1225a1e0bdd005e1c291c1fd1a40a10c0cdbab7b (1).jpg"
import { useTranslation } from "react-i18next"
import { Button } from "./ui/button"
import { Link } from "react-router-dom"

export default function Size() {
  const { t } = useTranslation()
  return (
    <section className="relative">
      <img
        className="h-[320px] w-full object-cover sm:h-[584px]"
        src={sizeImg}
        alt=""
      />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/40 via-black/60 to-black/80" />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-[#FFFCF9]">
        <h2 className="mb-3 text-xl font-bold sm:text-[40px]">
          {t("size.title2")}
        </h2>
        <p className="max-w-[800px] text-sm sm:text-[22px] sm:font-bold">
          {t("size.discription2")}
        </p>
        <Button
          asChild
          className="mt-6 h-auto rounded-2xl bg-[#FFFCF9] px-7 py-3 text-base font-medium text-[#FF914C] hover:bg-white sm:mt-12 sm:px-10 sm:py-4 sm:text-[24px]"
        >
          <Link to="/sizing">{t("size.btn2")}</Link>
        </Button>
      </div>
    </section>
  )
}
