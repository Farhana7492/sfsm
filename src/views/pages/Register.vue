<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { api } from "@/config/api";

const router = useRouter();

// form data
const form = ref({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
});

// roles list
const roles = ref<any[]>([]);
const errors = ref<any>({});
const loading = ref(false);

// load roles
const fetchRoles = async () => {
    try {
        const res = await api.get("/roles-list");
        roles.value = res.data;
    } catch (err) {
        console.error("Failed to load roles");
    }
};

onMounted(fetchRoles);

// submit register
const register = async () => {
    errors.value = {};
    loading.value = true;

    try {
        await api.post("/register", form.value);
        router.push("/login");
    } catch (err: any) {
        if (err.response?.status === 422) {
            errors.value = err.response.data.errors;
        }
    } finally {
        loading.value = false;
    }
};
</script>

<template>
    <div
        class="position-relative overflow-hidden text-bg-light min-vh-100 d-flex align-items-center justify-content-center">
        <div class="d-flex align-items-center justify-content-center w-100">
            <div class="row justify-content-center w-100">
                <div class="col-md-8 col-lg-6 col-xxl-6">
                    <div class="card mb-0">
                        <div class="card-body">
                            <h1 class="text-center mb-3">Smart Farming</h1>

                            <form @submit.prevent="register">

                                <!-- Name -->
                                <div class="mb-3">
                                    <label class="form-label">Name</label>
                                    <input type="text" class="form-control" v-model="form.name" />
                                    <small class="text-danger">{{ errors.name?.[0] }}</small>
                                </div>

                                <!-- Email -->
                                <div class="mb-3">
                                    <label class="form-label">Email Address</label>
                                    <input type="email" class="form-control" v-model="form.email" />
                                    <small class="text-danger">{{ errors.email?.[0] }}</small>
                                </div>

                                <!-- Role -->
                                <div class="mb-3">
                                    <label class="form-label">Role</label>
                                    <input type="text" class="form-control" value="Farmer" disabled />
                                </div>


                                <!-- Password -->
                                <div class="mb-3">
                                    <label class="form-label">Password</label>
                                    <input type="password" class="form-control" v-model="form.password" />
                                    <small class="text-danger">{{ errors.password?.[0] }}</small>
                                </div>

                                <!-- Confirm Password -->
                                <div class="mb-4">
                                    <label class="form-label">Confirm Password</label>
                                    <input type="password" class="form-control" v-model="form.password_confirmation" />
                                </div>

                                <button type="submit" class="btn btn-primary w-100" :disabled="loading">
                                    {{ loading ? "Registering..." : "Register" }}
                                </button>

                                <div class="d-flex align-items-center justify-content-center mt-3">
                                    <p class="mb-0 fw-bold">Already have an account?</p>
                                    <router-link to="/login" class="text-primary fw-bold ms-2">
                                        Log In
                                    </router-link>
                                </div>

                            </form>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped></style>