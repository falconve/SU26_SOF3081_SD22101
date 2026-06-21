<script setup>
import { ref } from 'vue'

// Khai báo biến API để chứa link API
let API = `http://localhost:3000/san-pham`

// Khai báo 1 biến để chứa dữ liệu lấy được từ API
let danhSachSanPham = ref([])

// Dùng fetch để truy cập vào link API
fetch(API)
  .then((res) => res.json())
  .then((data) => {
    danhSachSanPham.value = data
  })

// Tạo hàm xoá
let xoa = (idSanPham) => {
  //alert(`Bạn đã ấn vào nút xoá`) => để test
  //alert(`id của sản phẩm là: ${idSanPham}`) => test lấy id của SP

  // Sử dụng fetch để xoá sản phẩm theo id
  // ĐỂ XOÁ ĐC SẢN PHẨM: LINK_API/ID_SẢN_PHẨM
  fetch(`${API}/${idSanPham}`, { method: `DELETE` }).then(() => {
    alert(`Xoá thành công`)
    // Cập nhật lại sản phẩm khi đã xoá
    // danhSachSanPham.value.filter => dùng để lọc đi những sản phẩm khi đã ấn nút xoá
    // Muốn lọc thì phải có điều kiện lọc: sanPham !== idSanPham
    danhSachSanPham.value = danhSachSanPham.value.filter((sanPham) => sanPham.id !== idSanPham)
  })
}
</script>

<template>
  <!-- Tạo đường dẫn /them-san-pham và component ThemSanPham.vue -->
  <a href="/them-san-pham">Thêm sản phẩm</a>
  <table border="1">
    <thead>
      <tr>
        <th>Id</th>
        <th>Tên sản phẩm</th>
        <th>Số lượng</th>
        <th>Giá tiền</th>
        <th>Hành động</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="sanPham in danhSachSanPham">
        <td>{{ sanPham.id }}</td>
        <td>{{ sanPham.tenSanPham }}</td>
        <td>{{ sanPham.soLuong }}</td>
        <td>{{ sanPham.giaTien }}</td>
        <td>
          <!-- 
            - @click là sự kiện ấn chuột
            - Đi cùng với sự kiện cần có 1 hàm để quản lý logic 
            -->
          <button @click="xoa(`${sanPham.id}`)">Xoá</button>
          <!-- Chức năng hiển thị chi tiết của 1 sản phẩm -->
          <!-- 
            - Tạo đường dẫn /chi-tiet-san-pham: đường đẫn 
            phải là đường đẫn động có tham số :id
            - Tạo component ChiTietSanPham
            - Tạo thẻ a để link tới đường dẫn /chi-tiet-san-pham
           -->
          <a :href="`/chi-tiet-san-pham/${sanPham.id}`">Chi tiết sản phẩm</a>
          <!-- Chức năng sửa (cập nhật) sản phẩm -->
          <!-- 
            - Tạo đường /sua-san-pham: đường dẫn phải là đường dẫn động có
            tham số :id
            - Tạo component SuaSanPham
           -->
          <a :href="`/sua-san-pham/${sanPham.id}`">Sửa sản phẩm</a>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped></style>
