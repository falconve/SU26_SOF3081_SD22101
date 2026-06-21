<script setup>
import router from '@/router'
import { ref } from 'vue'

let API = `http://localhost:3000/san-pham`

// Tạo các biến để kết hợp cùng v-model lưu lại giá trị khi người dùng nhập ở
// ô input
let tenSanPham = ref(``)
let soLuong = ref(``)
let giaTien = ref(``)

let themSanPham = () => {
  // Tạo 1 đối tượng để lưu lại toàn bộ thông tin
  let sanPham = {
    id: Math.floor(Math.random() * 9999).toString(), // Phải tạo id tự động
    tenSanPham: tenSanPham.value,
    soLuong: soLuong.value,
    giaTien: giaTien.value,
  }

  // Sử dụng fetch để gửi thông tin và lưu vào file db.json
  fetch(API, {
    method: `POST`, // Phương thức để gửi thông tin đi
    body: JSON.stringify(sanPham), // body: nội dung gửi đi
  }).then(() => {
    // Đứa ra thông báo
    alert(`Tạo sản phẩm thành công`)
    // Chuyển hướng về trang /san-pham
    router.push(`/san-pham`)
  })
}
</script>

<template>
  <h1>Trang thêm sản phẩm</h1>

  <div>
    <label for="">Tên sản phẩm</label>
    <input type="text" v-model="tenSanPham" />
  </div>
  <div>
    <label for="">Số lượng</label>
    <input type="text" v-model="soLuong" />
  </div>
  <div>
    <label for="">Giá tiền</label>
    <input type="text" v-model="giaTien" />
  </div>

  <button @click="themSanPham">Thêm sản phẩm</button>
</template>

<script setup></script>
