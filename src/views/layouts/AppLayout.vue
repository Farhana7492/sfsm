<script setup lang="ts">
import Footer from './Footer.vue';
import Navbar from './Navbar.vue';
import Sidebar from './Sidebar.vue';



</script>

<template>
  <div class="page-wrapper" id="main-wrapper" data-layout="vertical" data-navbarbg="skin6" data-sidebartype="full"
    data-sidebar-position="fixed" data-header-position="fixed">

    
    <!-- Sidebar Start -->
    <Sidebar />
    <!--  Sidebar End -->
    <!--  Main wrapper -->
    <div class="body-wrapper">
      <!--  Header Start -->
      <header class="app-header">
        <Navbar />
      </header>
      <!--  Header End -->
      <div class="body-wrapper-inner">
      <div class="container">
      
      <router-view />
      </div>
      
      </div>
      <Footer/>
    </div>
  </div> 
</template>

<style>
  .body-wrapper-inner {
  padding-top: 70px; /* match navbar height */
}


</style>
