<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'

// Mục tiêu
// Lấy id từ thanh địa để sử dụng
let route = useRoute()

// Lấy id từ thanh địa chỉ
let idSanPham = route.params.id

// Sử dụng fetch để lấy thông tin sản phẩm: tên, số lượng, giá tiền
// Khai báo biến sanPham để lưu lại lại thông tin lấy được từ API
let sanPham = ref(``)
let API = `http://localhost:3000/san-pham`

fetch(`${API}/${idSanPham}`)
  .then((res) => res.json())
  .then((data) => {
    sanPham.value = data
  })
</script>

<template>
  <h1>id sản phẩm là: {{ idSanPham }}</h1>
  <h1>tên sản phẩm là: {{ sanPham.tenSanPham }}</h1>
  <h1>số lượng sản phẩm là: {{ sanPham.soLuong }}</h1>
  <h1>giá tiền sản phẩm là: {{ sanPham.giaTien }}</h1>
</template>

<style scoped></style>
