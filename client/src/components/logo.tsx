import { GalleryVerticalEnd } from "lucide-react"
import { Link } from "react-router"

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="Go to homepage">
      <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
        <GalleryVerticalEnd className="size-6" />
      </div>
      <p className="text-xl font-bold hidden lg:block">Lorem Ipsum</p>
    </Link>
  )
}
