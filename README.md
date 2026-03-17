# Product Management Application

Ứng dụng web quản lý sản phẩm xây dựng bằng Node.js, Express, EJS và DynamoDB Local (chạy trên Docker).

## Yêu cầu:

- Node.js >= 14.x
- npm hoặc yarn
- Docker & Docker Compose
- Port 3000 (cho ứng dụng)
- Port 8000 (cho DynamoDB Local)

## Cài đặt:

### 1. Clone hoặc tải project
```bash
cd t:\ThanhTung
```

### 2. Cài đặt dependencies
```bash
npm install
```

### 3. Khởi động DynamoDB Local bằng Docker
```bash
docker-compose up -d
```

Kiểm tra DynamoDB đã chạy:
```bash
# Nếu thành công sẽ thấy container dynamodb-local chạy
docker ps
```

## Chạy ứng dụng:

### Mode Development (với auto-reload)
```bash
npm run dev
```

### Mode Production
```bash
npm start
```

Mở trình duyệt và truy cập: **http://localhost:3000**

## Cấu trúc Dự án:

```
├── app.js                 # File chính
├── package.json          # Dependencies
├── docker-compose.yml    # Config Docker DynamoDB
├── config/
│   ├── db.js            # Config kết nối DynamoDB
│   └── initializeTable.js # Khởi tạo bảng Products
├── controllers/
│   └── ProductController.js  # Logic CRUD
├── models/
│   └── Product.js        # Model DynamoDB operations
├── routes/
│   └── products.js       # Các routes
├── middleware/
│   └── upload.js         # Config Multer upload ảnh
├── views/
│   ├── index.ejs         # Trang danh sách
│   ├── add.ejs          # Form thêm sản phẩm
│   ├── edit.ejs         # Form sửa sản phẩm
│   ├── detail.ejs       # Trang chi tiết
│   ├── error.ejs        # Trang lỗi
│   └── layout.ejs       # Layout chung
└── public/
    ├── css/
    │   └── style.css    # CSS styles
    └── uploads/         # Thư mục lưu ảnh
```

## Chức năng:

✅ **Hiển thị danh sách sản phẩm** - Dạng table với ảnh, tên, giá, kho hàng
✅ **Thêm sản phẩm** - Form với upload ảnh
✅ **Sửa sản phẩm** - Cập nhật thông tin và ảnh
✅ **Xóa sản phẩm** - Xóa khỏi DB và file ảnh cũ
✅ **Xem chi tiết** - Hiển thị đầy đủ thông tin sản phẩm
✅ **Tìm kiếm** - Tìm kiếm sản phẩm theo tên
✅ **Validation** - Kiểm tra dữ liệu nhập
✅ **Thông báo** - Success/error messages

## Bảng Products:

| Trường | Kiểu | Mô tả |
|--------|------|-------|
| id | String (UUID) | Khóa chính |
| name | String | Tên sản phẩm |
| price | Number | Giá sản phẩm |
| unit_in_stock | Number | Số lượng tồn kho |
| url_image | String | Đường dẫn ảnh |
| createdAt | String | Thời gian tạo |
| updatedAt | String | Thời gian cập nhật |

## Hướng dẫn Sử dụng:

### Thêm sản phẩm:
1. Click nút "Add Product" trên trang chính
2. Điền thông tin: Tên, Giá, Số lượng
3. Chọn ảnh (tùy chọn)
4. Click "Add Product"

### Sửa sản phẩm:
1. Click nút sửa (biểu tượng bút chì) trên danh sách
2. Sửa thông tin cần thiết
3. Chọn ảnh mới nếu muốn (ảnh cũ sẽ bị xóa)
4. Click "Update Product"

### Xóa sản phẩm:
1. Click nút xóa (biểu tượng thùng rác)
2. Confirm xóa trong dialog
3. Sản phẩm và ảnh sẽ bị xóa

### Tìm kiếm:
1. Nhập từ khóa tìm kiếm trong ô tìm kiếm
2. Click nút Search hoặc nhấn Enter
3. Click "Clear" để xem lại danh sách đầy đủ

## Xử lý Lỗi:

### DynamoDB không kết nối:
```bash
# Kiểm tra Docker chạy không
docker ps

# Nếu không, khởi động lại
docker-compose down
docker-compose up -d
```

### Port 3000 hoặc 8000 đã được dùng:
```bash
# Thay đổi port trong app.js hoặc docker-compose.yml
```

### Lỗi upload ảnh:
- Kiểm tra file size < 5MB
- Kiểm tra format: JPEG, PNG, GIF, WEBP

## Dừng ứng dụng:

```bash
# Dừng DynamoDB Local
docker-compose down

# Hoặc xóa volume
docker-compose down -v
```

## Điểm cộng khuyến khích:

- ✅ Kiểm tra dữ liệu nhập (validation)
- ✅ Thông báo thành công/thất bại (toast messages)
- ✅ Tìm kiếm sản phẩm
- ✅ Xử lý xóa ảnh cũ
- ✅ Giao diện Bootstrap 5 đẹp

---

Made with ❤️ by Your Name
