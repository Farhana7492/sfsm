import { createApp } from 'vue'
import App from './App.vue'
import myRouter from './routes/index.js'
import '@fortawesome/fontawesome-free/css/all.css'

import "./assets/css/styles.min.css"

// jQuery
import './assets/libs/jquery/dist/jquery.min.js'

// Bootstrap Bundle
import './assets/libs/bootstrap/dist/js/bootstrap.bundle.min.js'

// Template custom js
import './assets/js/sidebarmenu.js'
import './assets/js/app.min.js'
import './assets/js/dashboard.js'

// Simplebar, ApexCharts
import './assets/libs/apexcharts/dist/apexcharts.min.js'
import './assets/libs/simplebar/dist/simplebar.js'

// ICONIFY (external CDN)
const script = document.createElement('script')
script.src = 'https://cdn.jsdelivr.net/npm/iconify-icon@1.0.8/dist/iconify-icon.min.js'
document.head.appendChild(script)

createApp(App).use(myRouter).mount('#app')
