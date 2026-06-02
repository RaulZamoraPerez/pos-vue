import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useImageStore = defineStore('image', () => {
  const isUploading = ref(false)
  const imageUrl = ref('')

  async function uploadImage(file) {
    try {
      isUploading.value = true

      const formData = new FormData()
      formData.append('file', file)
      formData.append('upload_preset', 'quiosco_comida')

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`,
        {
          method: 'POST',
          body: formData,
        },
      )

      const result = await response.json()

      if (result.error) {
        throw new Error(result.error.message)
      }

      imageUrl.value = result.secure_url
      return result.secure_url
    } catch (error) {
      console.error('Error al subir imagen:', error)
      throw error
    } finally {
      isUploading.value = false
    }
  }

  return {
    isUploading,
    imageUrl,
    uploadImage,
  }
})
