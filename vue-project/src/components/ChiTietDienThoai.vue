<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'

let route = useRoute()
let API = `http://localhost:3000/dien-thoai`

let idDienThoai = route.params.id

let dienThoai = ref()

fetch(`${API}/${idDienThoai}`)
  .then((res) => res.json())
  .then((data) => (dienThoai.value = data))
</script>

<template>
  <p>Tên điện thoại: {{ dienThoai.tenDienThoai }}</p>
  <p>Giá tiền: {{ dienThoai.giaTien }}</p>
</template>

<style scoped></style>
