<!-- Cấu trúc 1 file. vue cần có 3 phần:
- <script setup></script> => Chứa logic: code javascript
- <template></template> => Chứa giao diện: html / css
- <style scoped></style> => Chứa CSS
-->
<script setup>
// khai báo biến trong JS
let thanhPho = `Hải Phòng`
</script>

<template>
  <!-- <a href="/vue-router">Chuyển tới trang /vue-router</a> -->

  <a href="/">Chuyển tới trang /</a>
  <br />
  <!-- Ngoài thẻ a để chuyển hướng thì còn thẻ router-link -->
  <router-link to="/vue-router"> Chuyển tới đường dẫn /vue-rotuer </router-link>

  <!-- Muốn hiển thị giá trị của 1 biến trên giao diện
    SỬ DỤNG: {{ TÊN BIẾN }} 
    -->
  <p>Hôm nay là thứ 6, ngày 04/06/2026 {{ thanhPho }}</p>
  <p>Đây là Component Giới Thiệu sẽ được hiển thị tương ứng với đường dẫn /</p>
</template>

<style scoped></style>
