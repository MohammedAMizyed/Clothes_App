import { useFeatured } from "@/hooks/useFeatured"
import ProductSection from "./ProductSection"

export function ShowFeaturedProducts({ title }: { title: string }) {
  const { data, isLoading, error } = useFeatured()
  return (
    <ProductSection
      title={title}
      data={data}
      isLoading={isLoading}
      error={error}
    />
  )
}
