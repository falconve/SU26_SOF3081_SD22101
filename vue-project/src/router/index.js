import Api from '@/components/Api.vue'
import ChiTietDienThoai from '@/components/ChiTietDienThoai.vue'
import ChiTietSanPham from '@/components/ChiTietSanPham.vue'
import DienThoai from '@/components/DienThoai.vue'
import GioiThieu from '@/components/GioiThieu.vue'
import SanPham from '@/components/SanPham.vue'
import SinhVien from '@/components/SinhVien.vue'
import SuaDienThoai from '@/components/SuaDienThoai.vue'
import SuaSanPham from '@/components/SuaSanPham.vue'
import ThemDienThoai from '@/components/ThemDienThoai.vue'
import ThemSanPham from '@/components/ThemSanPham.vue'
import VueRouter from '@/components/VueRouter.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  // routes => nơi tạo đường dẫn và cấu hình hiển thị component
  routes: [
    // Mỗi 1 đường dẫn tương ứng với {}
    // Bên trong dấu {}: cần có 2 thông tin:
    // path => tên đường dẫn
    // component => giao diện hiển thị khi truy cập vào đường dẫn

    // VÍ DỤ: Khi truy cập vào đường dẫn /sinh-vien => thì giao diện
    // trang sinh viên được hiển thị
    {
      path: `/`,
      component: GioiThieu,
    },
    {
      path: `/vue-router`,
      component: VueRouter,
    },
    // Đường dẫn động
    {
      path: `/sinh-vien/:id`, // dấu : là tham số động
      component: SinhVien,
    },
    {
      path: `/bai-viet`,
      component: Api,
    },
    {
      path: `/san-pham`,
      component: SanPham,
    },
    {
      path: `/them-san-pham`,
      component: ThemSanPham,
    },
    {
      path: `/chi-tiet-san-pham/:id`, // đường dẫn động với tham số id
      component: ChiTietSanPham,
    },
    {
      path: `/sua-san-pham/:id`,
      component: SuaSanPham,
    },
    {
      path: `/dien-thoai`,
      component: DienThoai,
    },
    {
      path: `/them-dien-thoai`,
      component: ThemDienThoai,
    },
    {
      path: `/chi-tiet-dien-thoai/:id`,
      component: ChiTietDienThoai,
    },
    {
      path: `/sua-dien-thoai/:id`,
      component: SuaDienThoai,
    },
  ],
})

export default router
