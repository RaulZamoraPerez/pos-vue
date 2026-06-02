import { defineStore } from 'pinia'
import { computed } from 'vue'

import { collection, addDoc, where, query, limit, orderBy } from 'firebase/firestore'
import { useFirestore, useCollection } from 'vuefire'
export const useProductStore = defineStore('products', () => {
  const db = useFirestore()
  const categories = [
    { id: 1, name: 'sudaderas' },
    { id: 2, name: 'Tenis' },
    { id: 3, name: 'lentes' },
  ]

  //consultas
  const q = query(collection(db, 'products'))

  const productsCollection = useCollection(q)

  async function createProduct(product) {
    await addDoc(collection(db, 'products'), product)
  }

  const categoryOptions = computed(() => {
    const options = [
      { label: 'Seleccionar categoría', value: '', attrs: { disabled: true } },
      ...categories.map((category) => ({
        label: category.name,
        value: category.id,
      })),
    ]
    return options
  })
  return {
    createProduct,
    categoryOptions,
    productsCollection,
  }
})
