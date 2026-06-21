<script setup>
import router from '@/router'
import { ref } from 'vue'
import { useRoute } from 'vue-router'

let route = useRoute()
let API = `http://localhost:3000/dien-thoai`

let idDienThoai = route.params.id

let dienThoai = ref()

fetch(`${API}/${idDienThoai}`)
  .then((res) => res.json())
  .then((data) => (dienThoai.value = data))

let sua = () => {
  fetch(`${API}/${idDienThoai}`, {
    method: `PUT`,
    body: JSON.stringify(dienThoai.value),
  }).then(() => {
    alert(`Sửa thành công`)
    router.push(`/dien-thoai`)
  })
}
</script>

<template>
  <div>
    <label for="">Tên điện thoại</label>
    <input type="text" v-model="dienThoai.tenDienThoai" />
  </div>
  <div>
    <label for="">Giá tiền</label>
    <input type="text" v-model="dienThoai.giaTien" />
  </div>
  <button @click="sua">Sửa</button>
</template>

<style scoped></style>
