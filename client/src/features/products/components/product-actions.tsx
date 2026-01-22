import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { useAuth0 } from "@auth0/auth0-react"
import { MessagesSquare, Pencil, Trash2 } from "lucide-react"
import { useNavigate } from "react-router"
import type { Product } from "../types/product"
import { useCreateConversation } from "../../conversations/api/create-conversation"
import { useDeleteProduct } from "../api/delete-product"

interface ProductActionsProps {
  product: Product
}

export default function ProductActions({ product }: ProductActionsProps) {
  const navigate = useNavigate()
  const { user, isAuthenticated, loginWithRedirect } = useAuth0()

  const createConversationMutation = useCreateConversation()
  const deleteProductMutation = useDeleteProduct()

  const handleDelete = () => deleteProductMutation.mutate(product.id, { onSuccess: () => navigate("/") })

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
    <div className="flex flex-col items-start gap-4 mt-4">
      {isProductOwner ? (
        <>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="w-full py-6 font-semibold rounded-full">
                <Trash2 size={16} />
                Delete
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete}>Continue</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <Button
            variant="outline"
            onClick={() => navigate(`/products/${product.id}/edit`)}
            className="w-full p-6 font-semibold rounded-full"
          >
            <Pencil size={16} />
            Edit
          </Button>
        </>
      ) : (
        <Button className="w-full p-6 font-semibold rounded-full" onClick={handleContactSeller}>
          <MessagesSquare size={20} />
          Contact seller
        </Button>
      )}
    </div>
  )
}
