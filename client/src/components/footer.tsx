import { GalleryVerticalEnd } from "lucide-react"
import { Link } from "react-router"
import { Separator } from "./ui/separator"

export default function Footer() {
  return (
    <footer>
      <Separator className="mt-6" />
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 py-7">
        <div className="flex flex-col items-start justify-center">
          <Link to="/" className="flex items-center gap-2">
            <GalleryVerticalEnd className="size-6" />
            <p className="text-base font-bold">Lorem Ipsum</p>
          </Link>
        </div>
        <p className="font-normal text-sm">© 2025 Lorem Ipsum. All rights reserved.</p>
      </div>
    </footer>
  )
}
