import { ProductImageUploader } from "@/features/products/components/product-image-uploader"
import { type ProductFormData, productFormSchema } from "@/features/products/schema/product-schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { CategoryDropdown } from "./category-dropdown"
import { Button } from "./ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "./ui/field"
import { Input } from "./ui/input"
import { InputGroup, InputGroupTextarea, InputGroupAddon, InputGroupText } from "./ui/input-group"
import type { Product } from "@/features/products/types/product"

interface ProductFormProps {
  product?: Product
  onSubmit: (product: ProductFormData) => void
}

export default function ProductForm({ onSubmit, product }: ProductFormProps) {
  const { handleSubmit, control, setValue, getValues } = useForm<ProductFormData>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      title: product?.title || "",
      description: product?.description || "",
      price: Number(product?.price) || 0,
      categoryId: product?.categoryId || 0,
      imageKeys: product?.imageKeys || [],
    },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup>
        <Controller
          name="imageKeys"
          control={control}
          render={({ fieldState }) => (
            <ProductImageUploader fieldState={fieldState} product={product} setValue={setValue} getValues={getValues} />
          )}
        />
        <Controller
          name="title"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="title">Title</FieldLabel>
              <Input
                {...field}
                id="title"
                aria-invalid={fieldState.invalid}
                placeholder="Product title"
                autoComplete="off"
                className="text-sm"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="description"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="description">Description</FieldLabel>
              <InputGroup>
                <InputGroupTextarea
                  {...field}
                  id="description"
                  placeholder="Product description"
                  rows={6}
                  className="min-h-24 resize-none text-sm"
                  aria-invalid={fieldState.invalid}
                />
                <InputGroupAddon align="block-end">
                  <InputGroupText className="tabular-nums">{field.value.length}/100 characters</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="price"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="price">Price</FieldLabel>
              <Input
                {...field}
                onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                id="price"
                aria-invalid={fieldState.invalid}
                placeholder="Price"
                autoComplete="off"
                type="number"
                step={1}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <CategoryDropdown control={control} />
      </FieldGroup>
      <Button type="submit" className="cursor-pointer mt-8">
        Submit
      </Button>
    </form>
  )
}
