<script setup>
import { ref } from 'vue'

// Method:
// GET =>  Trang hiển thị tất cả sản phẩm và trang chi tiết sản phẩm
// POST => Trang thêm mới sản phẩm
// PUT => Trang cập nhật (sửa) sản phẩm
// DELETE => Xoá sản phẩm

// Khai báo biến API để lưu lại link API
let API = `http://localhost:3000/dien-thoai`

// Tạo 1 biến để lưu lại dữ liệu lấy đc từ API
let dsDienThoai = ref([])

// Sử dụng fetch để lấy dữ liệu trên API
fetch(API)
  .then((res) => res.json())
  .then((data) => (dsDienThoai.value = data))

let xoa = (idDienThoai) => {
  fetch(`${API}/${idDienThoai}`, {
    method: `DELETE`,
  }).then(() => {
    alert(`Xoá thành công`)
    dsDienThoai.value = dsDienThoai.value.filter((dienThoai) => dienThoai.id !== idDienThoai)
  })
}
</script>

<template>
  <a href="/them-dien-thoai">Thêm sản phẩm</a>
  <table border="1">
    <tr>
      <th>Id</th>
      <th>Tên điện thoại</th>
      <th>Giá tiền</th>
      <th>Hành động</th>
    </tr>
    <tr v-for="dienThoai in dsDienThoai">
      <td>{{ dienThoai.id }}</td>
      <td>{{ dienThoai.tenDienThoai }}</td>
      <td>{{ dienThoai.giaTien }}</td>
      <td>
        <button @click="xoa(`${dienThoai.id}`)">Xoá</button>
        <a :href="`/sua-dien-thoai/${dienThoai.id}`">Sửa</a>
        <a :href="`/chi-tiet-dien-thoai/${dienThoai.id}`">Chi tiết</a>
      </td>
    </tr>
  </table>
</template>

<style scoped></style>
