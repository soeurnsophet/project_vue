<script setup>
import axios from 'axios';
import { ref } from 'vue';

const productList = ref([])
const fetchProducts = async () => {
    const respone = await axios.get("https://dummyjson.com/products")
    productList.value = respone.data.products
}

fetchProducts()

</script>

<template>
    <div class="container mt-4">
        <h1 class="text-center mb-5">Our Latest Products</h1>
        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            <div class="col" v-for="(p,index) in productList" :key="index">
                <div class="card h-100">
                    <img :src="p.thumbnail" class="card-img-top" alt="Product 1">
                    <div class="card-body">
                        <h5 class="card-title">{{ p.title }}</h5>
                        <p class="card-text">{{p.description}}</p>
                        <div class="d-flex align-items-center justify-content-between">
                            <p class="m-0 fs-2 fw-bold text-danger">${{ p.price }}</p>
                            <a href="#" class="btn btn-primary">Buy Now</a>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>
</template>