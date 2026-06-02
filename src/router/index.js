import { createRouter, createWebHistory } from 'vue-router'
import ShopView from '../views/ShopView.vue'
import AdminLayout from '../views/admin/AdminLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'shop',
      component: ShopView,
    },
    {
      path: '/admin',
      name: 'admin', // es para identificar la ruta, no es el nombre del componente
      component: AdminLayout,
      children: [
        {
          path: 'productos',
          name: 'admin-productos',
          component: () => import('../views/admin/ProductsView.vue'),
        },
        {
          path: 'productos/nuevo',
          name: 'new-product',
          component: () => import('../views/admin/NewProductView.vue'),
        },
        {
          path: 'ventas',
          name: 'admin-ventas',
          component: () => import('../views/admin/SalesView.vue'),
        },
      ],
    },
  ],
})

export default router
