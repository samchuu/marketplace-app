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
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu"

interface ProductFormProps {
  product?: Product
  onSubmit: (product: ProductFormData) => void
}

const CONDITION_OPTIONS = ["Unopened", "New", "Like New", "Used", "Fair"]

export default function ProductForm({ onSubmit, product }: ProductFormProps) {
  const { handleSubmit, control, setValue, getValues } = useForm<ProductFormData>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      brand: product?.brand || "",
      condition: product?.condition,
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
          name="brand"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="brand">Brand</FieldLabel>
              <Input
                {...field}
                id="brand"
                aria-invalid={fieldState.invalid}
                placeholder="Product brand"
                autoComplete="off"
                className="text-sm"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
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
          name="condition"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="condition">Condition</FieldLabel>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="w-full text-left justify-start cursor-pointer font-normal pl-3 text-[#737373]">
                    {field.value || "Select condition"}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" sideOffset={0}>
                  {CONDITION_OPTIONS.map((condition) => (
                    <DropdownMenuItem key={condition} onSelect={() => field.onChange(condition)}>
                      {condition}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </DropdownMenu>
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
                  onChange={(e) => field.onChange(e.target.value.slice(0, 400))}
                  aria-invalid={fieldState.invalid}
                />
                <InputGroupAddon align="block-end">
                  <InputGroupText className="tabular-nums">{field.value.length}/400 characters</InputGroupText>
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
                onChange={(e) => field.onChange(parseFloat(e.target.value) || "")}
                value={field.value === 0 ? "" : field.value}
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
