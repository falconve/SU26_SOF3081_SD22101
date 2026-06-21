<script setup>
import { ref } from 'vue'

// Vmodel là gì?
// - Dùng để tương tác dữ liệu 2 chiều
// giữa code JS <script setup> và giao diện <template>

let doAn = ref(``) // => để trống hoặc là chuỗi rỗng

let diem = ref()
</script>

<template>
  <label for="">Nhập đồ bạn muốn ăn: </label>
  <!-- v-model thường được sử dụng với thẻ input
  CÚ PHÁP: v-model="tên biến" 
  -->
  <input type="text" v-model="doAn" />
  <h3>Đồ tôi muốn ăn là: {{ doAn }}</h3>

  <!-- Xây dựng giao diện gồm 1 thẻ input và 1 label để nhập điểm -->
  <!-- 
  Nếu điểm <= 10 và điểm > 9 => Xếp loại xuất sắc  
  Nếu điểm < 9 và điểm > 8 => Xếp loại giỏi
  Nếu điểm < 8 và điểm > 7 => Xếp loại khá
  Nếu điểm < 7 và điểm > 6 => Xếp loại trung bình 
  Còn lại xếp loại yếu

  Xếp loại hiển thị ở thẻ h4
   -->
  <label for="diem-xep-loai">Nhập điểm</label>
  <input type="text" id="diem-xep-loai" v-model="diem" />

  <h4 v-if="diem <= 10 && diem > 9">Xuất sắc</h4>
  <h4 v-else-if="diem <= 9 && diem > 8">Giỏi</h4>
  <h4 v-else-if="diem <= 8 && diem > 7">Khá</h4>
  <h4 v-else-if="diem <= 7 && diem > 6">Trung Bình</h4>
  <h4 v-else-if="diem <= 6 && diem >= 0">Yếu</h4>
  <h4 v-else>Bạn chưa nhập điểm hoặc nhập sai điểm</h4>

  <!-- Xây dựng giao diện gồm:
   - Input nhập họ tên 
   - Input nhập tuổi
   - Input nhập chuyên ngành
   - Nút ấn thêm sinh viên
   - Sau khi nhập đầy đủ thông và ấn nút thêm sinh viên 
   thì hiển thông tin dưới dạng bảng gồm 3 cột Họ tên, tuổi, chuyên
   ngành (table)
   -->

  <!-- Logic
    - Thông tin sinh viên phải được lưu dưới dạng object và sau 
    đó lưu vào mảng
    VD: 
    [
        {
            hoTen: `Tuấn Anh`,
            tuoi: 28,
            chuyenNganh: CNTT
        }, 
        {
            hoTen: `Khánh Lâm`,
            tuoi: 27,
            chuyenNganh: TKĐH
        }
    ]
    
    -->

  <!-- Gợi ý: sử dụng: v-for, v-model -->
</template>

<style scoped></style>
