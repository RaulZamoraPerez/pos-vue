<script setup>
import { ref } from 'vue'
import Link from '@/components/Link.vue'
import { useImageStore } from '@/stores/imageStore'
import { useProductStore } from '@/stores/products'
import { useRouter } from 'vue-router'

const imageStore = useImageStore()
const products = useProductStore()
const router = useRouter()

const formData = ref({
  name: '',
  image: null,
  category: '',
  price: 0,
  availability: 0
})

const handleImageChange = async (event) => {
  const file = event.target.files?.[0]
  if (!file) return

  try {
    const url = await imageStore.uploadImage(file)
    formData.value.image = url
  } catch (error) {
    alert('Error al subir imagen: ' + error.message)
  }
}

const submitHandler = async (data) => {
  const { image, ...values } = data

  try {
    await products.createProduct({
      ...values,
      image: imageStore.imageUrl
    })

    //se guardo
    router.push({ name: 'admin-productos' })



  } catch (error) {

  }
}
</script>

<template>
  <div>
    <Link to="admin-productos">
      Volver
    </Link>

    <h1 class="text-4xl font-bold my-10">Nuevo Producto</h1>
    <div class="flex justify-center bg-white shadow">
      <div class="mt-10 p-10 w-full 2xl:w-2/4">
        <FormKit type="form" submit-label="Agregar Producto" @submit="submitHandler" :disabled="imageStore.isUploading"
          :value="formData">

          <FormKit type="text" label="nombre" name="name" placeholder="Nombre del producto" validation="required"
            :validation-messages="{ required: 'El nombre del producto es requerido' }" v-model.trim="formData.name" />

          <FormKit type="file" label="Imagen Producto" name="image" validation="required"
            :validation-messages="{ required: 'la imagen del producto es requerido' }" accept=".jpg, .jpeg, .png"
            multiple="false" @change="handleImageChange" />

          <!-- Preview de la imagen -->
          <div v-if="imageStore.imageUrl" class="mb-4">
            <img :src="imageStore.imageUrl" alt="preview" class="w-32 h-32 object-cover rounded" />

          </div>

          <FormKit type="select" label="categoria" name="category" placeholder="Seleccionar categoría"
            validation="required" :validation-messages="{ required: 'La categoría del producto es requerida' }"
            :options="products.categoryOptions" v-model.number="formData.category" />
          <FormKit type="number" label="Precio" name="price" placeholder="Precio del producto" validation="required"
            :validation-messages="{ required: 'El precio del producto es requerido' }" min="1"
            v-model.number="formData.price" />












        </FormKit>
      </div>


    </div>


  </div>
</template>
