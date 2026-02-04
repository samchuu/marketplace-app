import { createPortal } from "react-dom"
import { useUpdateProductStatus } from "../api/update-product-status"
import type { Product } from "../types/product"
import { useGetConversations } from "@/features/conversations/api/get-conversations"
import { Button } from "@/components/ui/button"

interface ProductSaleModalProps {
  saleModal: boolean
  product: Product
  setSaleModal: React.Dispatch<React.SetStateAction<boolean>>
}

export default function ProductSaleModal({ saleModal, setSaleModal, product }: ProductSaleModalProps) {
  const updateProductStatusMutation = useUpdateProductStatus()
  const { data: conversations } = useGetConversations()

  if (!saleModal || !conversations) return null

  // Only show conversations related to this product
  const filteredConversations = conversations.filter((conversation) => conversation.productId === product.id)

  const handleSale = (buyerAuth0Id: string) => {
    updateProductStatusMutation.mutate(
      {
        id: product.id,
        status: "sold",
        soldToAuth0Id: buyerAuth0Id,
      },
      {
        onSuccess: () => setSaleModal(false),
      },
    )
  }

  return createPortal(
    <>
      <div className="fixed inset-0 bg-black/40 z-40" onClick={() => setSaleModal(false)} />

      <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
        <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
          <h3>
            Select the buyer for <span className="font-semibold">{product.title}</span>
          </h3>

          {filteredConversations.length > 0 ? (
            <div className="flex flex-col gap-2 max-h-96 overflow-y-auto my-4">
              {filteredConversations.map((conversation) => (
                <div
                  key={conversation.id}
                  onClick={() => handleSale(conversation.otherAuth0Id)}
                  className="flex gap-2 items-center bg-gray-100 hover:bg-gray-200 p-2 rounded-lg cursor-pointer"
                >
                  <img
                    src={conversation.otherUserPicture}
                    alt={conversation.otherUserNickname}
                    className="w-8 h-8 rounded-full"
                    referrerPolicy="no-referrer"
                  />
                  <p className="text-sm font-medium text-gray-700">{conversation.otherUserNickname}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500 my-4">No buyers have contacted you yet.</p>
          )}

          <Button variant="outline" onClick={() => setSaleModal(false)}>
            Cancel
          </Button>
        </div>
      </div>
    </>,
    document.body,
  )
}
