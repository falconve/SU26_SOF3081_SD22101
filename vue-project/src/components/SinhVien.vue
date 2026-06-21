<script setup>
import { useRoute } from 'vue-router'

// Lấy tham số động từ đường dẫn trên thanh địa chỉ
let route = useRoute()

// Khai báo biến để lấy tham số từ đường dẫn động
let idSinhVien = route.params.id
</script>

<template>
  <h1>Trang thông tin chi tiết của sinh viên</h1>

  <h4>Mã sinh viên là: {{ idSinhVien }}</h4>
</template>

<script setup></script>
