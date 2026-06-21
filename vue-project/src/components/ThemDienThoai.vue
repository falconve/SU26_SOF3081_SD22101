<script setup>
import router from '@/router'
import { ref } from 'vue'
// METHOD:
// POST => Trang thêm mới sản phẩm
let API = `http://localhost:3000/dien-thoai`

let tenDienThoai = ref(``)
let giaTien = ref(``)

let themMoi = () => {
  let dienThoai = {
    id: Math.floor(Math.random() * 9999).toString(),
    tenDienThoai: tenDienThoai.value,
    giaTien: giaTien.value,
  }

  fetch(API, {
    method: `POST`,
    body: JSON.stringify(dienThoai),
  }).then(() => {
    alert(`Thêm  thành công`)
    router.push('/dien-thoai')
  })
}
</script>

<template>
  <div>
    <label for="">Tên điện thoại</label>
    <input type="text" v-model="tenDienThoai" />
  </div>
  <div>
    <label for="">Giá tiền</label>
    <input type="text" v-model="giaTien" />
  </div>
  <button @click="themMoi">Thêm mới</button>
</template>

<style scoped></style>
