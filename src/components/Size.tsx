import sizeImg from "../assets/1225a1e0bdd005e1c291c1fd1a40a10c0cdbab7b (1).jpg"
import { useTranslation } from "react-i18next"
import { Button } from "./ui/button"
import { Link } from "react-router-dom"
import { Ruler } from "lucide-react"

export default function Size() {
  const { t } = useTranslation()
  return (
    <section className="container mx-auto px-4">
      <div className="group relative overflow-hidden rounded-[28px] sm:rounded-[32px]">
        <img
          className="h-[340px] w-full object-cover transition-transform duration-[1.5s] group-hover:scale-105 sm:h-[520px]"
          src={sizeImg}
          alt=""
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/40 via-black/60 to-black/80" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-[#FFFCF9]">
          <span className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md sm:size-14">
            <Ruler className="size-6 text-[#FFB27D] sm:size-7" />
          </span>
          <h2 className="mb-3 text-2xl font-bold sm:text-[40px]">{t("size.title2")}</h2>
          <p className="max-w-[760px] text-sm leading-relaxed text-white/85 sm:text-xl sm:font-medium">
            {t("size.discription2")}
          </p>
          <Button
            asChild
            className="mt-7 h-auto rounded-2xl bg-[#FFFCF9] px-8 py-3 text-base font-bold text-[#FF914C] shadow-xl shadow-black/20 transition-all hover:-translate-y-0.5 hover:bg-white sm:mt-10 sm:px-10 sm:py-4 sm:text-xl"
          >
            <Link to="/sizing">{t("size.btn2")}</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
