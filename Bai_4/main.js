// ÔN TẬP TỔNG QUAN VỀ JS
// 0. Kiểu dữ liệu

// - Kiểu số: số nguyên, số thập phân
// VD:
// Số nguyên: 1, 2, -1, -2,
// Số thập phân: 9.5, -3

// - Kiểu chuỗi: Tuấn Anh, SD22101
// VD: `Tuấn Anh`
// LƯU Ý: khi cho nội dung vào giữa dấu ``
// => coi là kiểu chuỗi

// - Mảng (Array): Cho phép
// chứa nhiều kiểu dữ liệu trong 1 biến
// VD:
// [1, 2, 3, -1, 9.5] => Mảng kiểu số
// [`a`, `b`, `c`] => Mảng kiểu chuỗi
// [`Tuấn Anh`, 2026]

// - Đối tượng (Object)

// 1. Khai báo biến
// CÚ PHÁP: let <tên biến> = giá trị của biến
// LƯU Ý:
// - tên biến phải có nghĩa
// - nếu tên biến có 2 từ trở lên thì từ đầu tiên viết thường
// từ số 2 trở đi viết hoa chữ cái đầu tiên
// - tên biến KHÔNG ĐƯỢC CÓ DẤU CÁCH và viết tiếng việt có dấu

// VD:
let hoTen = `Tuấn Anh`;

// Bài tập: Khai báo biến để lưu lại tuổi và địa chỉ
let tuoi = 28;
let diaChi = `Hải Phòng`;

let dsLop = [`Khắc Đức`, `Giang Minh`, `Tuấn Hưng`, `Vũ`, `Tuấn Anh`];
// Bài tập: Khai báo 1 mảng gồm 5 phần tử là số nguyên và số thập phân
let dsSo = [1, -2, 1.8, 6.7];

// 2. Các toán tử & biểu thức so sánh
// Các phép toán: +, -, *, /, % (chia lấy kết quả là số dư)
// Các phép so sánh: >, >=, <, <=, == (so sánh bằng),
// != (so sánh khác)

// so sánh và (&&): 2 điều kiện đều phải đúng => true còn lại là false
// so sánh hoặc (||): 2 điều kiện sai => false còn lại là true

// 3. Cấu trúc điều kiện
// - if .. else => có 1 điều kiện
// - if .. else if .. else => có nhiều điều kiện
// - switch .. case => chia theo từng case

// 4. Mảng
// - Vị trí trong mảng: bắt đầu từ vị trí số 0
let dsHoaQua = [`🍎`, `🥑`, `🍉`];
// Hiển thị kết quả trên trình duyệt
// VD: hiển thị phần tử số ở vị trí số 1
console.log(dsHoaQua[1]); // => hiển thị phần tử trong mảng

// Đếm số lượng phần tử trong mảng
// CÚ PHÁP: tên mảng.length => kết quả là số nguyên
console.log(dsHoaQua.length); // 3

// Bài tập: Khai báo mảng chưa 5 tên tỉnh thành phố
// 1. Hiển thị phần tử ở ví số 3
// 2. Hiển thị phần từ đầu tiên trong mảng
// 3. Hiển thị phần tử cuối cùng. GỢI Ý: sử dụng .length


// 5. Hàm

// 6. Vòng lặp
