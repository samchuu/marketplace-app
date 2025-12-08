import { useNavigate, useParams } from "react-router"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import ProductForm from "@/components/product-form"
import type { ProductFormData } from "@/features/products/schema/product-schema"
import { useGetProduct } from "@/features/products/api/get-products"
import { useEditProduct } from "@/features/products/api/edit-product"

export default function EditProductPage() {
  const params = useParams()
  const id = Number(params.id)

  const navigate = useNavigate()

  const { data: product } = useGetProduct(id)

  const editProductMutation = useEditProduct()

  const onSubmit = (formData: ProductFormData) => {
    const fd = new FormData()
    fd.append("title", formData.title)
    fd.append("description", formData.description)
    fd.append("price", String(formData.price))
    fd.append("categoryId", String(formData.categoryId))

    editProductMutation.mutate({ id: id, formData: fd }, { onSuccess: (data) => navigate(`/products/${data.id}`) })
  }

  return (
    <Card className="w-full sm:max-w-md mx-auto my-16">
      <CardHeader>
        <CardTitle>Product page</CardTitle>
        <CardDescription>Update product information below.</CardDescription>
      </CardHeader>
      <CardContent>
        <ProductForm onSubmit={onSubmit} product={product} />
      </CardContent>
    </Card>
  )
}
