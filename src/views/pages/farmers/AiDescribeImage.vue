<script setup lang="ts">
import { ref } from "vue";
import { api } from "@/config/api"; // your Axios instance

// reactive variables
const selectedFile = ref<File | null>(null);
const loading = ref(false);
const result = ref<string | null>(null);
const error = ref<string | null>(null);

// handle file change
const handleFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  const file = target.files?.[0];

  if (file) {
    selectedFile.value = file; // ✅ file is definitely a File
  } else {
    selectedFile.value = null; // no file selected
  }
};


// submit form
const uploadImage = async () => {
    if (!selectedFile.value) {
        error.value = "Please select an image first.";
        return;
    }

    loading.value = true;
    error.value = null;
    result.value = null;

    try {
        const formData = new FormData();
        formData.append("image", selectedFile.value);

        const res = await api.post("/ai/describe-image", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });

        result.value = res.data.description;
    } catch (err: any) {
        console.error("AI Upload Error:", err.response?.data);
        alert(err.response?.data?.details);
        error.value =
            err.response?.data?.error || "Something went wrong. Please try again.";
    } finally {
        loading.value = false;
    }
};
</script>

<template>
    <div class="container py-5">
        <h1>AI Plant Diagnosis</h1>

        <div class="mb-3">
            <input type="file" accept="image/*" @change="handleFileChange" />
        </div>

        <button class="btn btn-primary mb-3" @click="uploadImage" :disabled="loading">
            {{ loading ? "Analyzing..." : "Analyze Image" }}
        </button>

        <div v-if="error" class="alert alert-danger">{{ error }}</div>
        <div v-if="result" class="alert alert-success">
            <strong>Diagnosis:</strong> {{ result }}
        </div>
    </div>
</template>

<style scoped>
input[type="file"] {
    display: block;
}
</style>
