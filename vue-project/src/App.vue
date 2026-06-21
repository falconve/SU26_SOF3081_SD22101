<script setup>
import GioiThieu from './components/GioiThieu.vue'
import Ref from './components/Ref.vue'
import ViDu from './components/ViDu.vue'
import VModel from './components/VModel.vue'
</script>

<template>
  <!-- // là nơi hiển thị component tương ứng với đường dẫn hiện tại -->
  <router-view />

  <!-- <h1>SD22101</h1>
  <h1>Tuấn Anh</h1>
  <p>28</p>
  <-- Hiển thị tên, tuổi vào 1 thẻ html bất kì -->

  <!-- <p>
    Visit <a href="https://vuejs.org/" target="_blank" rel="noopener">vuejs.org</a> to read the
    documentation
  </p> -->

  <!-- Sử dụng component GioiThieu -->
  <!-- <GioiThieu /> -->
  <!-- Sử dụng component ViDu -->
  <!-- <ViDu /> -->

  <!-- BT: Tạo component ViDu.vue 
  - Hiển thị "Đây là ví dụ Component" ở thẻ h1 
  -  Tạo 1 biến diaChi để lưu lại địa chỉ của bản thân
  - Sau đó hiển thị giá trị của biến diaChi ở thẻ h3
  -->

  <!-- Quản lý sự thay đổi của biến -->
  <!-- Tạo component Ref.vue -->
  <!-- <Ref /> -->
  <!-- Vmodel.vue -->
  <!-- <VModel /> -->
</template>

<style scoped></style>
