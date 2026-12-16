# Rong — Website quản lý và cho thuê xe máy

Bài tập nhóm cuối kỳ môn Lập trình Web.

Đề tài 19 — Xây dựng website quản lý dịch vụ cho thuê xe máy.

## 1. Công nghệ sử dụng

| Thành phần | Công nghệ |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Node.js, Express |
| Database | MySQL |
| Authentication | Express Session, bcryptjs |
| Quản lý session | Express MySQL Session |
| Xử lý hình ảnh | Sharp |
| Icon | Lucide React |

## 2. Chức năng

### Khách hàng

- Đăng ký, đăng nhập và đăng xuất.
- Quản lý thông tin cá nhân.
- Cập nhật giấy phép lái xe.
- Thay đổi mật khẩu.
- Tìm kiếm xe theo thời gian thuê.
- Lọc xe theo loại, hãng và giá thuê.
- Xem thông tin chi tiết xe.
- Đặt thuê xe trực tuyến.
- Theo dõi lịch sử thuê và hủy đơn.

### Nhân viên

- Quản lý đội xe.
- Quản lý loại xe và giá thuê.
- Quản lý hình ảnh và trạng thái bảo dưỡng.
- Quản lý hợp đồng thuê xe.
- Bàn giao và nhận trả xe.
- Thống kê doanh thu.

## 3. Cấu trúc thư mục

```text
Webdatxemaycuoiki/
├── client/          Frontend React
├── server/          Backend Express
├── database/        Cấu trúc và dữ liệu MySQL
├── .gitignore
└── README.md
```

## 4. Yêu cầu môi trường

- Node.js 24
- npm
- MySQL 8
- MySQL Workbench
- Git

## 5. Hướng dẫn cài đặt

### Bước 1. Clone repository

```bash
git clone https://github.com/dinhtrung070-hash/Webdatxemaycuoiki.git
cd Webdatxemaycuoiki
```

### Bước 2. Khởi tạo database

Mở MySQL Workbench và chạy lần lượt hai file:

1. `database/schema.sql`
2. `database/seed_30.sql`

Kiểm tra dữ liệu:

```sql
USE rong;

SELECT COUNT(*) FROM vehicles;
```

Khi khởi tạo trên database mới, kết quả mong đợi là 30 xe.

### Bước 3. Cài đặt Backend

Mở Terminal tại thư mục gốc:

```bash
cd server
npm ci
```

Sao chép file `.env.example` thành `.env`.

Trên Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Cấu hình thông tin kết nối MySQL:

```env
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=mat_khau_mysql_cua_ban
DB_NAME=rong

SESSION_SECRET=thay_bang_chuoi_bi_mat_rieng
```

Tạo chuỗi bí mật cho SESSION_SECRET bằng lệnh:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Sao chép kết quả vào SESSION_SECRET.

Khởi động Backend:

```bash
npm run dev
```

Backend chạy tại http://localhost:5000

### Bước 4. Cài đặt Frontend

Mở Terminal thứ hai tại thư mục gốc:

```bash
cd client
npm ci
npm run dev
```

Truy cập http://localhost:5173

## 6. Tạo tài khoản nhân viên

Đăng ký một tài khoản mới trên website.

Trong MySQL Workbench, kiểm tra tài khoản vừa tạo:

```sql
USE rong;

SELECT id, full_name, phone, role
FROM users;
```

Cấp quyền nhân viên cho tài khoản đã chọn.
Thay số điện thoại ví dụ bằng số vừa đăng ký.

```sql
UPDATE users
SET role = 'staff'
WHERE phone = '0900000001';

COMMIT;
```

Đăng nhập lại để truy cập trang quản lý.

## 7. Phân quyền

| Vai trò | Quyền truy cập |
|---|---|
| customer | Tìm xe, đặt thuê và quản lý thông tin cá nhân |
| staff | Quản lý xe, hợp đồng và thống kê |

## 8. Thành viên nhóm

| STT | Họ và tên | Mã sinh viên |
|---|---|---|
| 1 | | |
| 2 | | |
| 3 | | |

## 9. Lưu ý

- Khởi động MySQL trước khi chạy Backend.
- Chạy đồng thời Frontend và Backend.
- Không đưa file .env lên GitHub.
- Ảnh xe được tải lên trong quá trình sử dụng sẽ được lưu tại
  server/uploads/vehicles.
- Mỗi thành viên sử dụng database MySQL cục bộ riêng.