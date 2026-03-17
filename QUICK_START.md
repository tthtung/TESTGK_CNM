# QUICK START GUIDE - Product Management System

## 🚀 Bắt đầu nhanh (5 phút)

### Bước 1: Cài đặt dependencies
```bash
npm install
```

### Bước 2: Khởi động Docker DynamoDB Local
```bash
docker-compose up -d
```

Kiểm tra:
```bash
docker ps
```
Sẽ thấy container `dynamodb-local` đang chạy.

### Bước 3: Khởi tạo bảng Products
```bash
node scripts/setup-db.js
```

### Bước 4: Chạy ứng dụng
**Development (auto-reload):**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

### Bước 5: Mở trình duyệt
```
http://localhost:3000
```

---

## 📋 Các lệnh hữu ích

| Lệnh | Mục đích |
|------|----------|
| `npm install` | Cài đặt dependencies |
| `npm run dev` | Chạy development server (auto-reload) |
| `npm start` | Chạy production server |
| `docker-compose up -d` | Khởi động DynamoDB Local |
| `docker-compose down` | Dừng DynamoDB Local |
| `docker-compose down -v` | Xóa DynamoDB Local + dữ liệu |
| `node scripts/setup-db.js` | Khởi tạo/kiểm tra bảng Products |

---

## 🎯 Các tính năng

✅ **Danh sách sản phẩm** - Hiển thị bảng với ảnh, tên, giá, kho hàng
✅ **Thêm sản phẩm** - Upload ảnh, lưu vào thư mục uploads
✅ **Sửa sản phẩm** - Cập nhật thông tin, hình ảnh mới
✅ **Xóa sản phẩm** - Xóa khỏi DB, xóa file ảnh cũ
✅ **Xem chi tiết** - Thông tin đầy đủ của sản phẩm
✅ **Tìm kiếm** - Tìm theo tên sản phẩm

## ✨ Điểm cộng khuyến khích

- ✅ Validation dữ liệu nhập
- ✅ Thông báo success/error
- ✅ Tìm kiếm sản phẩm
- ✅ Xử lý xóa ảnh cũ
- ✅ Giao diện Bootstrap 5 đẹp

---

## 🔧 Cấu trúc Dự án

```
├── app.js                    # File chính
├── package.json              # Dependencies
├── docker-compose.yml        # Docker config
├── config/                   # Cấu hình
│   ├── db.js                # Kết nối DynamoDB
│   └── initializeTable.js    # Tự động tạo bảng trên startup
├── controllers/
│   └── ProductController.js  # Logic CRUD
├── models/
│   └── Product.js           # Model DynamoDB
├── routes/
│   └── products.js          # Routes
├── middleware/
│   └── upload.js            # Multer configuration
├── views/
│   ├── index.ejs            # Danh sách sản phẩm
│   ├── add.ejs              # Thêm sản phẩm
│   ├── edit.ejs             # Sửa sản phẩm
│   ├── detail.ejs           # Chi tiết sản phẩm
│   ├── error.ejs            # Trang lỗi
│   ├── layout.ejs           # Layout chung
│   └── layouts/
│       └── header.ejs       # Header component
├── public/
│   ├── css/
│   │   └── style.css        # Styles
│   ├── js/
│   │   └── app.js           # Client-side scripts
│   └── uploads/             # Thư mục ảnh (tự động tạo)
├── scripts/
│   └── setup-db.js          # Database setup helper
└── README.md                # Tài liệu đầy đủ
```

---

## 🐛 Xử lý sự cố

### DynamoDB không kết nối?
```bash
# Kiểm tra Docker
docker ps

# Khởi động lại DynamoDB
docker-compose down
docker-compose up -d

# Kiểm tra logs
docker logs dynamodb-local
```

### Port 3000 đã được dùng?
Thay đổi port trong `app.js`:
```javascript
const PORT = process.env.PORT || 3001; // Đổi từ 3000 sang 3001
```

### Port 8000 đã được dùng?
Thay đổi trong `docker-compose.yml`:
```yaml
ports:
  - "8001:8000"  # Đổi port host từ 8000 sang 8001
```

Sau đó update `config/db.js`:
```javascript
endpoint: 'http://localhost:8001'
```

---

## 📖 Thông tin thêm

- **Framework:** Express.js
- **Template Engine:** EJS
- **Database:** DynamoDB Local (Docker)
- **Upload:** Multer
- **UI Framework:** Bootstrap 5
- **Icons:** Bootstrap Icons

---

## ✅ Checklist trước khi submit

- [ ] Docker DynamoDB chạy
- [ ] npm install đã cài đặt
- [ ] Ứng dụng chạy trên http://localhost:3000
- [ ] Có thể thêm, sửa, xóa sản phẩm
- [ ] Ảnh upload thành công
- [ ] Tìm kiếm hoạt động
- [ ] Giao diện hiển thị đúng

---

Made with ❤️ 

Cần giúp? Xem README.md để tài liệu đầy đủ.
