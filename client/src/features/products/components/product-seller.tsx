import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router"
import type { Product } from "../types/product"

interface ProductSellerProps {
  owner: Product["owner"]
}

export default function ProductSeller({ owner }: ProductSellerProps) {
  const navigate = useNavigate()

  return (
    <div className="rounded-2xl border border-gray-100 bg-gray-100 p-6 shadow-sm">
      <h3 className="font-semibold text-base mb-3">Seller Information</h3>
      <div className="flex items-center gap-3 mb-3">
        <img src={owner.picture} alt={`profile of ${owner.name}`} className="rounded-full w-12 h-12" referrerPolicy="no-referrer" />
        <div>
          <p className="font-semibold">{owner.name}</p>
          <p className="text-gray-500 text-sm">Member since {new Date(owner.createdAt).getFullYear()}</p>
        </div>
      </div>
      <Button variant="outline" className="w-full rounded-full" onClick={() => navigate(`/users/${owner.nickname}`)}>
        View Profile
      </Button>
    </div>
  )
}
