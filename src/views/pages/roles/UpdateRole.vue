<script setup lang="ts">
import { api } from '@/config/api';
import { defaultRole, type Role } from '@/interfaces/Role';
import { ref } from 'vue';
import { useRoute } from 'vue-router';




const router = useRoute();
const id = router.params.id;
// let role = ref<Role>(defaultRole);
let role = ref<Role | null>(null); // Initially null, waiting for data


api.get(`roles/${id}`)
.then(response => {
    console.log(response.data);
    role.value = response.data.data;
})
.catch(error => {
    console.log(error);
})

function handleSubmit(){   
    
    let formData = new FormData();
    formData.append('name' , role.value?.name || '');
    formData.append('_method','PUT');

    api.post(`roles/${id}`,formData)
    .then(response => {
        console.log(response.data);
    })
    .catch(error => {
        console.log (error);
        console.log(error.status);
        if(error.status === 400){
            alert(error.response.data.message);
        }
    });

}

</script>

<template>
    <div>

    <router-link :to="`/roles`" class="btn btn-primary" > Back</router-link>
        <form @submit.prevent="handleSubmit">
            <div class="mb-3">
                <label for="exampleInputEmail1" class="form-label">Name</label>
                <input type="text" class="form-control" id="exampleInputEmail1" v-model="role.name">
            </div>            
            <button type="submit" class="btn btn-primary">Submit</button>
        </form>
    </div>
</template>

<style lang="scss" scoped></style>