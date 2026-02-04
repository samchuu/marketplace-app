import { Button } from "@/components/ui/button"
import { useAuth0 } from "@auth0/auth0-react"
import { Bookmark, Handshake, MessagesSquare, Pencil } from "lucide-react"
import { useNavigate } from "react-router"
import { useCreateConversation } from "../../conversations/api/create-conversation"
import type { Product, ProductStatus } from "../types/product"
import ProductActionDelete from "./product-action-delete"
import { useUpdateProductStatus } from "../api/update-product-status"
import { useState } from "react"
import ProductSaleModal from "./product-sale-modal"

interface ProductActionsProps {
  product: Product
}

export default function ProductActions({ product }: ProductActionsProps) {
  const navigate = useNavigate()
  const { user, isAuthenticated, loginWithRedirect } = useAuth0()
  const [saleModal, setSaleModal] = useState(false)

  const createConversationMutation = useCreateConversation()
  const updateProductStatusMutation = useUpdateProductStatus()

  const handleProductStatus = (status: ProductStatus) => {
    if (status === "sold") {
      setSaleModal(true)
    } else {
      updateProductStatusMutation.mutate({ id: product.id, status })
    }
  }

  const handleToggleReserve = () => {
    const newStatus: ProductStatus = product.status === "reserved" ? "available" : "reserved"
    handleProductStatus(newStatus)
  }

  const handleContactSeller = () => {
    if (!isAuthenticated) return loginWithRedirect()

    createConversationMutation.mutate(product.id, {
      onSuccess: (conversation) => {
        navigate(`/messages/${conversation.id}`)
      },
    })
  }

  const isProductOwner = isAuthenticated && user?.sub === product.createdByAuth0Id

  return (
    <>
      <div className="flex flex-col items-start gap-4 mt-4">
        {isProductOwner ? (
          <>
            <ProductActionDelete product={product} />
            <Button
              variant="outline"
              onClick={() => navigate(`/products/${product.id}/edit`)}
              className="w-full p-6 font-semibold bg-slate-200 text-slate-700 hover:bg-slate-300 rounded-full disabled:opacity-30 disabled:bg-gray-300"
              disabled={product.status === "sold"}
            >
              <Pencil size={16} />
              Edit
            </Button>
            <div className="flex gap-2 w-full">
              <Button
                disabled={product.status === "sold"}
                variant="outline"
                onClick={() => handleProductStatus("sold")}
                className="flex-1 p-6 font-semibold rounded-full disabled:opacity-30 disabled:bg-gray-300"
              >
                <Handshake size={16} />
                Mark as sold
              </Button>

              <Button
                variant="outline"
                onClick={handleToggleReserve}
                className="flex-1 p-6 font-semibold rounded-full disabled:opacity-30 disabled:bg-gray-300"
                disabled={product.status === "sold"}
              >
                <Bookmark size={16} />
                Reserve
              </Button>
            </div>
          </>
        ) : (
          <Button className="w-full p-6 font-semibold rounded-full" onClick={handleContactSeller}>
            <MessagesSquare size={20} />
            Contact seller
          </Button>
        )}
      </div>

      {saleModal && <ProductSaleModal saleModal={saleModal} setSaleModal={setSaleModal} product={product} />}
    </>
  )
}
