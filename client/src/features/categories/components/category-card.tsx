import { categoryImages, slugify } from "@/features/categories/utils/category-images"
import { Link } from "react-router"

interface CategoryCardProps {
  name: string
  id: number
}

export default function CategoryCard({ name, id }: CategoryCardProps) {
  const slug = slugify(name)
  const imagePath = categoryImages[slug] ?? categoryImages.default

  return (
    <Link
      to={`category/${id}/${slug}`}
      className="block relative rounded-lg overflow-hidden shadow-md hover:scale-105 transition-transform"
    >
      <img src={imagePath} alt="images" className="w-full h-48 sm:h-64 lg:h-80 object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-black/25"></div>
      <p className="absolute bottom-4 left-4 text-white font-medium">{name}</p>
    </Link>
  )
}
