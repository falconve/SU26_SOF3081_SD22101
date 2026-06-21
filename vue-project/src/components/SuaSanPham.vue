<script setup>
import router from '@/router'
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

// Hàm sửa sản phẩm
let suaSanPham = () => {
  fetch(`${API}/${idSanPham}`, {
    method: `PUT`,
    body: JSON.stringify(sanPham.value),
  }).then(() => {
    alert(`Sửa sản phẩm thành công`)
    router.push(`/san-pham`)
  })
}
</script>

<template>
  <h1>Trang sửa sản phẩm</h1>

  <div>
    <label for="">Tên sản phẩm</label>
    <input type="text" v-model="sanPham.tenSanPham" />
  </div>
  <div>
    <label for="">Số lượng</label>
    <input type="text" v-model="sanPham.soLuong" />
  </div>
  <div>
    <label for="">Giá tiền</label>
    <input type="text" v-model="sanPham.giaTien" />
  </div>

  <button @click="suaSanPham">Sửa sản phẩm</button>
</template>

<style scoped></style>
