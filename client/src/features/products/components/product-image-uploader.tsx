import { AlertCircle, Image } from "lucide-react"
import type { ControllerFieldState, UseFormGetValues, UseFormSetValue } from "react-hook-form"
import { Swiper, SwiperSlide } from "swiper/react"
import type { ProductFormData } from "../schema/product-schema"
import { useState } from "react"
import { useUploadProduct } from "../api/upload-product"
import { useDeleteProductImage } from "../api/delete-product-image"
import type { Product } from "../types/product"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import imageCompression from "browser-image-compression"

interface ProductImageUploaderProps {
  product?: Product
  fieldState: ControllerFieldState
  setValue: UseFormSetValue<ProductFormData>
  getValues: UseFormGetValues<ProductFormData>
}

export function ProductImageUploader({ product, fieldState, setValue, getValues }: ProductImageUploaderProps) {
  const [previewUrls, setPreviewUrls] = useState<string[]>(product?.imageUrls || [])
  const [alertMessage, setAlertMessage] = useState<string | null>(null)
  const uploadFilesMutation = useUploadProduct()
  const deleteProductImageMutation = useDeleteProductImage()
  const MAX_IMAGES = 5
  const MAX_FILE_SIZE_MB = 0.7
  const placeholderCount = Math.max(0, MAX_IMAGES - previewUrls.length)

  const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return
    const files = Array.from(e.target.files)

    try {
      const compressedFiles = await Promise.all(
        files.map((file) =>
          imageCompression(file, {
            maxSizeMB: MAX_FILE_SIZE_MB, // target max size
            useWebWorker: true,
          })
        )
      )

      // Check image count limit
      const currentImageCount = previewUrls.length
      const availableSlots = MAX_IMAGES - currentImageCount
      if (compressedFiles.length > availableSlots) {
        setAlertMessage(`You can only upload up to ${MAX_IMAGES} images.`)
        e.target.value = ""
        return
      }

      // Clear alert
      setAlertMessage(null)

      // Update previews
      const urls = compressedFiles.map((file) => URL.createObjectURL(file))
      setPreviewUrls((prev) => [...prev, ...urls])

      // Upload compressed files to S3
      uploadFilesMutation.mutate(compressedFiles, {
        onSuccess: (keys) => setValue("imageKeys", [...getValues("imageKeys"), ...keys]),
      })
    } catch (err) {
      console.error("Image compression/upload failed", err)
      setAlertMessage("Failed to process images. Please try again.")
    }

    // Reset input
    e.target.value = ""
  }

  const handleRemoveImage = async (index: number) => {
    const imageKey = getValues("imageKeys")[index]

    const id = product?.id
    if (!id) {
      // For new products, just remove locally
      setPreviewUrls((prev) => prev.filter((_, i) => i !== index))
      setValue(
        "imageKeys",
        getValues("imageKeys").filter((_, i) => i !== index)
      )
      return
    }

    deleteProductImageMutation.mutate(
      { id, imageKey },
      {
        onSuccess: () => {
          // Remove from local preview and form state
          setPreviewUrls((prev) => prev.filter((_, i) => i !== index))
          setValue(
            "imageKeys",
            getValues("imageKeys").filter((_, i) => i !== index)
          )
        },
      }
    )
  }

  return (
    <>
      {alertMessage && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Upload Error</AlertTitle>
          <AlertDescription>{alertMessage}</AlertDescription>
        </Alert>
      )}
      <Swiper
        className="max-w-full"
        spaceBetween={16}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 2 },
          1280: { slidesPerView: 3 },
        }}
      >
        {previewUrls.map((url, i) => (
          <SwiperSlide key={`image-${i}`} className="relative bg-gray-100 rounded-lg">
            <img src={url} alt={`Image ${i + 1}`} className="w-full h-48 object-contain" />
            <button
              type="button"
              onClick={() => handleRemoveImage(i)}
              className="absolute top-2 right-2 bg-white text-black cursor-pointer rounded-full w-6 h-6"
            >
              ×
            </button>
          </SwiperSlide>
        ))}
        {Array.from({ length: placeholderCount }).map((_, i) => (
          <SwiperSlide key={`placeholder-${i}`}>
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel
                className="h-48 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-50 hover:border-gray-400 transition-colors"
                htmlFor={`image-${i}`}
              >
                <Input
                  id={`image-${i}`}
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  multiple
                  onChange={(e) => handleFiles(e)}
                  className="hidden"
                  aria-invalid={fieldState.invalid}
                  aria-label={`image-${i}`}
                />
                <Image size={28} className="text-gray-400 mb-2" />
              </FieldLabel>
            </Field>
          </SwiperSlide>
        ))}
        {fieldState.invalid && <FieldError errors={[fieldState.error]} className="mt-3" />}
      </Swiper>
    </>
  )
}
