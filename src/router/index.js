import Dashboard from "@/layouts/Dashboard.vue";
import About from "@/pages/About.vue";
import Home from "@/pages/Home.vue";
import Product from "@/pages/Product.vue";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/dashboard",
    name: "dashboard",
    component: Dashboard,
    children: [
      {
        path: "home",
        name: "home",
        component: Home,
      },
      {
        path: "about",
        name: "about",
        component: About,
      },
      {
        path: "product",
        name: "product",
        component: Product,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes: routes,
});

export default router;
