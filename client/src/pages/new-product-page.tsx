import ProductForm from "@/components/product-form"
import { useAddProduct } from "@/features/products/api/add-product"
import { type ProductFormData } from "@/features/products/schema/product-schema"
import { useNavigate } from "react-router"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function NewProductPage() {
  const navigate = useNavigate()
  const addProductMutation = useAddProduct()

  const onSubmit = async (formData: ProductFormData) => {
    const payload = {
      title: formData.title,
      description: formData.description,
      price: formData.price,
      categoryId: formData.categoryId,
      imageKeys: formData.imageKeys,
      condition: formData.condition,
      brand: formData.brand,
    }

    addProductMutation.mutate(payload, { onSuccess: (data) => navigate(`/products/${data.id}`) })
  }

  return (
    <Card className="w-full sm:max-w-md lg:max-w-2xl mx-auto my-16">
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
