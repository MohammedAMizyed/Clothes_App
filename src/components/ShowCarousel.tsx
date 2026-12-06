import { useRecentProduct } from "@/hooks/useResentProducts"
import ProductSection from "./ProductSection"

export function ShowCarousel({ title }: { title: string }) {
  const { data, isLoading, error } = useRecentProduct()
  return (
    <ProductSection
      title={title}
      data={data}
      isLoading={isLoading}
      error={error}
    />
  )
}
