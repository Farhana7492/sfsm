import { createRouter, createWebHistory } from "vue-router";

import Login from "@/views/pages/Login.vue";
import Register from "@/views/pages/Register.vue";
import Dashboard from "@/views/pages/Dashboard.vue";
import CreateRole from "@/views/pages/roles/CreateRole.vue";
import ManageRole from "@/views/pages/roles/ManageRole.vue";
import UpdateRole from "@/views/pages/roles/UpdateRole.vue";

import AppLayout from "@/views/layouts/AppLayout.vue";
import AuthLayout from "@/views/layouts/AuthLayout.vue";
import AiDescribeImage from "@/views/pages/farmers/AiDescribeImage.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [

    // 🔓 Auth pages (NO layout)
    {
      path: "/",
      component: AuthLayout,
      children: [
        { path: "", component: Login },
        { path: "login", component: Login },
        { path: "register", component: Register },
      ],
    },

    // 🔐 App pages (WITH layout)
    {
      path: "/",
      component: AppLayout,
      children: [
        { path: "dashboard", component: Dashboard },
        { path: "roles", component: ManageRole },
        { path: "roles/:id", component: UpdateRole },
        { path: "create-role", component: CreateRole },
        {
          path: "/ai-describe",
          component: AiDescribeImage,
          meta: { requiresAuth: true }, // optional if you want only logged-in users
        }
      ],
    },
  ],
});

// 🔥 GLOBAL AUTH GUARD
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");

  // 🚫 Not logged in → block protected routes
  if (to.matched.some(r => r.meta.requiresAuth) && !token) {
    next("/login");
  }

  // 🔁 Logged in → block login/register
  else if (to.matched.some(r => r.meta.guest) && token) {
    next("/dashboard");
  }

  else {
    next();
  }
});

export default router;
