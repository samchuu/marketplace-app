import ProductForm from "@/components/product-form"
import { useAddProduct } from "@/features/products/api/add-product"
import { type ProductFormData } from "@/features/products/schema/product-schema"
import { useNavigate } from "react-router"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function NewProductPage() {
  const navigate = useNavigate()
  const addProductMutation = useAddProduct()

  const onSubmit = (formData: ProductFormData) => {
    const fd = new FormData()
    fd.append("title", formData.title)
    fd.append("description", formData.description)
    fd.append("price", String(formData.price))
    fd.append("categoryId", String(formData.categoryId))

    addProductMutation.mutate(fd, { onSuccess: (data) => navigate(`/products/${data.id}`) })
  }

  return (
    <Card className="w-full sm:max-w-md mx-auto my-16">
      <CardHeader>
        <CardTitle>Product page</CardTitle>
        <CardDescription>Enter product information to create a new listing.</CardDescription>
      </CardHeader>
      <CardContent>
        <ProductForm onSubmit={onSubmit} />
      </CardContent>
    </Card>
  )
}
