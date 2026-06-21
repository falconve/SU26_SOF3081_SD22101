<script setup>
import { ref } from 'vue'

// Ref là gì?
// - Dùng để quản lý sự thay đổi giá trị của 1 biến
// - Tức là khi biến có sự thay đổi về giá trị thì giao diện
// sẽ được cập nhật theo

//let dem = 0 // => khai báo biến với JS thuần
let dem = ref(0) // => khai báo biến và quản lý với ref

// Khai báo hàm trong JS
let tangBienDem = () => {
  // Tăng biến đếm thêm 1 đơn vị
  // Khi quản lý với ref: muốn thay đổi giá trị của 1 biến
  // thì phải sử dụng .value
  dem.value++
}

//   <!-- Tạo 2 biến hoTen & tuoi và quản lý giá trị với ref -->
let hoTen = ref(`Tuan Anh`)
let tuoi = ref(20)

//   <!-- Tạo 1 mảng danh sách đồ ăn và quản lý với ref -->
let danhSachDoAn = ref([`🍎`, `🥑`, `🥕`])

//   <!-- Tạo object thongTinSV: hoTen, diaChi, sdt và quản lý ref -->
let thongTinSV = ref({
  hoTen: `Tuan Anh`,
  diaChi: `Hải Phòng`,
  tuoi: 20,
})

let trangThaiDangNhap = ref(true)

let diem = ref(5)
</script>

<template>
  <p>Giá trị của biến đếm: {{ dem }}</p>
  <!-- Sự kiến ấn chuột: @click -->
  <!-- LƯU Ý: 
   - Tất cả các sự kiện trong vuejs bắt đầu bằng @<tên sự kiện> 
   - Các sự kiện đều CẦN PHẢI CÓ HÀM ĐỂ QUẢN LÝ LOGIC CỦA CỦA SỰ 
   KIỆN ĐÓ 
   -->
  <button @click="tangBienDem">Ấn để tăng</button>

  <!-- Sử dụng vòng lặp để hiển thị các phần tử của mảng -->
  <p>Danh sách các đồ ăn</p>
  <!-- Hiển thị đồ ăn dưới dạng danh sách -->
  <ul>
    <!-- CÚ PHÁP vòng lặp: v-for="value in source" -->
    <!-- LƯU Ý: 
      - value: là biến đại diện cho các phần tử trong mảng 
      - source: là mảng cần lặp
      -->
    <li v-for="doAn in danhSachDoAn">{{ doAn }}</li>
  </ul>

  <!-- Cấu trúc điều kiện: v-if, v-else-if, v-else -->
  <!-- 
    - Nếu điều kiện đúng thì code trong if được chạy
    - Nếu điều kiện sai thì code trong else được chạy
 -->
  <h2 v-if="trangThaiDangNhap">Đăng nhập thành công</h2>
  <h2 v-else>Đăng nhập thất bại</h2>

  <!-- Khai báo biến diem 
   - Nếu điểm > 8 => hiển thị giỏi
   - Nếu điểm > 7 => hiển thị khá
   - Nếu điểm > 5 => hiển thị trung bình
   - Còn lại yếu
   -->

  <h3 v-if="diem > 8">Giỏi</h3>
  <h3 v-else-if="diem > 7">Khá</h3>
  <h3 v-else-if="diem > 5">Trung bình</h3>
  <h3 v-else>Yếu</h3>
</template>

<style scoped></style>
