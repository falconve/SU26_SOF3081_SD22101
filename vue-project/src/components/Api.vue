<script setup>
import { ref } from 'vue'

// API là gì ?
// API là giao diện ứng dụng dành cho các hệ thống
// có thể giao tiếp để trao đổi dữ liệu với nhau

// VD: Khách hàng (VUEJS)
//          ||
// gọi món ăn qua Phục vụ bàn (API)
//          ||
// Đầu Bếp (Java)

// Khai báo biến để lưu lại đường dẫn API
let API = `http://localhost:3000/bai-viet`

// Khai báo biến để lưu lại dữ liệu lấy được từ API
let danhSachBaiViet = ref([])

// Sử dụng fetch để truy cập vào đường link API
// Tạm hiểu fetch giống như 1 trình duyệt web (VD: chrome, ...)
fetch(API)
  .then((res) => res.json())
  .then((data) => {
    // lưu dữ liệu lấy được từ API vào biến danhSachBaiViet
    danhSachBaiViet.value = data
  })
</script>

<template>
  <!-- Bài tập: Tạo 1 đường dẫn /bai-viet và hiển thị với 
    component Api.vue 
    -->
  <table border="1">
    <thead>
      <tr>
        <th>Id</th>
        <th>Tiêu đề bài viết</th>
        <th>Số lượt xem</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="baiViet in danhSachBaiViet">
        <td>{{ baiViet.id }}</td>
        <td>{{ baiViet.title }}</td>
        <td>{{ baiViet.views }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped></style>
