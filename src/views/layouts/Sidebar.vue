<script setup lang="ts">
import { useRouter } from "vue-router";
import { api } from "@/config/api";

const router = useRouter();

const logout = async () => {
  try {
    await api.post("/logout"); // token auto attached by interceptor
  } catch (error) {
    // even if token expired, we still logout locally
    console.error("Logout error", error);
  } finally {
    // 🔥 Clear local data
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    router.push("/login");
  }
};
</script>

<template>
  <aside class="left-sidebar">
    <!-- Sidebar scroll-->
    <div>
      <div class="brand-logo d-flex align-items-center justify-content-between">
        <a href="./index.html" class="text-nowrap logo-img">
          <img src="/src/assets/images/logos/logo.svg" alt="" />
        </a>
        <div class="close-btn d-xl-none d-block sidebartoggler cursor-pointer" id="sidebarCollapse">
          <i class="ti ti-x fs-6"></i>
        </div>
      </div>
      <!-- Sidebar navigation-->
      <nav class="sidebar-nav scroll-sidebar" data-simplebar="">
        <ul id="sidebarnav">
          <li class="nav-small-cap">
            <iconify-icon icon="solar:menu-dots-linear" class="nav-small-cap-icon fs-4"></iconify-icon>
            <span class="hide-menu">Home</span>
          </li>
          <li class="sidebar-item">
            <a class="sidebar-link" href="./index.html" aria-expanded="false">
              <i class="ti ti-atom"></i>
              <span class="hide-menu">Dashboard</span>
            </a>
          </li>
          <!-- ---------------------------------- -->
          <!-- Dashboard -->
          <!-- ---------------------------------- -->
          <li class="sidebar-item">
            <a class="sidebar-link justify-content-between" href="#" aria-expanded="false">
              <div class="d-flex align-items-center gap-3">
                <span class="d-flex">
                  <i class="ti ti-aperture"></i>
                </span>
                <span class="hide-menu">Users</span>
              </div>

            </a>
          </li>
          <li class="sidebar-item">
            <a class="sidebar-link justify-content-between" href="/ai-describe" aria-expanded="false">
              <div class="d-flex align-items-center gap-3">
                <span class="d-flex">
                  <i class="ti ti-shopping-cart"></i>
                </span>
                <span class="hide-menu">Analyze Image</span>
              </div>
            </a>
          </li>
          <li class="sidebar-item">
            <a class="sidebar-link justify-content-between" href="/roles" aria-expanded="false">
              <div class="d-flex align-items-center gap-3">
                <span class="d-flex">
                  <i class="ti ti-shopping-cart"></i>
                </span>
                <span class="hide-menu">Roles</span>
              </div>
            </a>
          </li>
          <li class="sidebar-item">
            <a class="sidebar-link justify-content-between" href="#" aria-expanded="false" @click.prevent="logout">
              <div class="d-flex align-items-center gap-3">
                <span class="d-flex">
                  <i class="ti ti-shopping-cart"></i>
                </span>
                <span class="hide-menu">Logout</span>
              </div>
            </a>
          </li>
        </ul>
      </nav>
      <!-- End Sidebar navigation -->
    </div>
    <!-- End Sidebar scroll-->
  </aside>
</template>