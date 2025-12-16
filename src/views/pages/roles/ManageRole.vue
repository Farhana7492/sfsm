<script setup lang="ts">
import { api } from '@/config/api';
import { defaultRole, type Role } from '@/interfaces/Role';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

    


let router = useRouter();

let roles = ref<Role[]>([defaultRole]);
function getRoles() {

    api.get('roles')
        .then(response => {
            roles.value = response.data;
            console.log(response.data);

            if (roles.value.length === 0) {
                router.push('/');
            }
            // categories.push(...response.data);
        })
        .catch(error => {
            console.log(error);
        })
}
getRoles();

function handleDelete(id: number) {
    confirm('Are you sure to delete ?');
    api.delete(`roles/${id}`)
        .then(() => {
            console.log('Deleted :', id);
            // categories.value = response.
            // formDelete();
            getRoles();
        })
        .catch(error => {
            console.log(error);
        })
    console.log(id);
 }
</script>
<template>
    <div>
        <h3>Role List</h3>
        <router-link to="/create-role" class="btn btn-primary">Add New Role</router-link>
        <table class="table table-striped">
            <thead>
                <tr>
                    <th>ID</th>
                    <th><i class="fa-regular fa-user"></i>Name</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="role in roles" :key="role.id">
                    <td>{{ role.id }}</td>
                    <td>{{ role.name }}</td>                    
                    <td>
                        <div>
                            <router-link :to="`/roles/${role.id}`" class="btn btn-outline-success me-2"><i
                                    class="fa-regular fa-pen-to-square"></i></router-link>
                            <button @click="handleDelete(role.id)" class="btn btn-outline-danger"><i
                                    class="fa-solid fa-trash"></i></button>
                        </div>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
<style>

</style>