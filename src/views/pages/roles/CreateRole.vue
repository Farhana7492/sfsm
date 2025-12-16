<script setup lang="ts">
import { ref } from 'vue';
import { api } from '@/config/api';
import { defaultRole, type Role } from '@/interfaces/Role';



const role = ref<Role>(defaultRole);
function formSubmit() {
    // alert ('Form Submitted');
    console.log(role.value.name);

    let formData = new FormData();
    formData.append('name', role.value.name);
    api.post('roles', formData)

        .then(response => {
            console.log(response.data);
            if (response.status === 201) {
            window.location.reload();
        }
        })
        .catch(error => {
            console.log(error);
        })

}
</script>

<template>
    <div>
    <h1 class="mt-3">Create New Role</h1>
        <form @submit.prevent="formSubmit">
            <div class="mb-3">
                <label for="exampleInputEmail1" class="form-label">Name</label>
                <input type="text" class="form-control" id="exampleInputEmail1" v-model="role.name">
            </div>            
            <button type="submit" class="btn btn-primary">Submit</button>
        </form>
        <router-link to="/roles" class="btn btn-outline-success mt-3">Back to List</router-link>
    </div>
</template>

<style lang="scss" scoped></style>