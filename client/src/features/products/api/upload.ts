import { api } from "@/lib/api-client"
import type { UploadFileResponse } from "../types/upload"

export const getUploadUrls = async (files: File[], token: string): Promise<UploadFileResponse[]> => {
  const body = { files: files.map((f) => ({ fileType: f.type, size: f.size })) }
  const { data } = await api.post<UploadFileResponse[]>(`/products/images`, body, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
  return data
}

export const uploadFileToS3 = async (file: File, uploadUrl: string) => {
  await api.put(uploadUrl, file, { headers: { "Content-Type": file.type } })
}

export const uploadProductImages = async (files: File[], token: string) => {
  const uploadData = await getUploadUrls(files, token)

  await Promise.all(uploadData.map((d, i) => uploadFileToS3(files[i], d.uploadUrl)))

  return uploadData.map((d) => d.key)
}
