# 📦 Hướng dẫn Cài đặt Chi tiết - Product Management System

## 🎯 Mục Tiêu

Hướng dẫn này sẽ giúp bạn cài đặt và chạy ứng dụng Product Management từ con số 0.

---

## 📋 Danh sách Kiểm tra Ban đầu

Trước khi bắt đầu, hãy đảm bảo:

- [ ] Bạn có quyền truy cập vào thư mục dự án
- [ ] Kết nối internet ổn định
- [ ] Có ít nhất 2GB RAM trống
- [ ] Ít nhất 1GB dung lượng ổ đĩa trống

---

## 🔧 Bước 1: Cài đặt Node.js

### Windows
1. Truy cập https://nodejs.org/
2. Download **LTS version** (Long Term Support)
3. Chạy installer (.msi)
4. Follow các bước setup:
   - Agree license
   - Choose install location (mặc định: `C:\Program Files\nodejs`)
   - Chọn **Add to PATH** (rất quan trọng!)
   - Finish

### macOS
```bash
# Sử dụng Homebrew
brew install node

# Hoặc download từ https://nodejs.org/
```

### Linux (Ubuntu/Debian)
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### Kiểm tra cài đặt
Mở **Command Prompt** (Windows) hoặc **Terminal** (macOS/Linux):

```bash
node --version
npm --version
```

Bạn sẽ thấy các version:
```
v18.x.x
9.x.x
```

---

## 🐳 Bước 2: Cài đặt Docker

### Windows 10/11
1. Download **Docker Desktop for Windows**: https://www.docker.com/products/docker-desktop
2. Chạy installer
3. Follow setup wizard
4. Chọn **Install required Windows components** nếu được hỏi
5. Restart máy
6. Docker Desktop sẽ tự động chạy

### macOS
1. Download **Docker Desktop for Mac**: https://www.docker.com/products/docker-desktop
2. Mở DMG file
3. Drag Docker icon vào Applications folder
4. Chạy Docker từ Applications
5. Grant permissions nếu được hỏi

### Linux (Ubuntu)
```bash
# Update package list
sudo apt-get update

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Add user to docker group
sudo usermod -aG docker $USER

# Logout and login again
exit

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

### Kiểm tra cài đặt
```bash
docker --version
docker-compose --version
```

Bạn sẽ thấy:
```
Docker version 24.x.x
Docker Compose version 2.x.x
```

---

## 📂 Bước 3: Tải Dự Án

### Option A: Nếu bạn đã có file dự án
1. Extract ZIP file vào thư mục bạn muốn
2. Mở Command Prompt/Terminal
3. Navigate đến thư mục dự án:
   ```bash
   cd path/to/ThanhTung
   ```

### Option B: Nếu bạn clone từ GitHub
```bash
git clone <repository-url>
cd ThanhTung
```

---

## ⚙️ Bước 4: Cài đặt Dependencies

Trong Command Prompt/Terminal (ở thư mục dự án):

```bash
npm install
```

Điều này sẽ:
- Download tất cả các package từ npm registry
- Cài vào thư mục `node_modules/`
- Tạo file `package-lock.json`

Quá trình này có thể mất 2-5 phút.

**Nếu thành công**, bạn sẽ thấy:
```
added 200 packages in 2m
```

---

## 🐳 Bước 5: Khởi động Docker DynamoDB Local

### Trên Windows
**Option 1: Sử dụng setup.bat (đơn giản nhất)**
```bash
# Double-click setup.bat file
# hoặc chạy:
setup.bat
```

**Option 2: Sử dụng command**
```bash
docker-compose up -d
```

### Trên macOS/Linux
```bash
docker-compose up -d
```

### Kiểm tra DynamoDB chạy?
```bash
docker ps
```

Bạn sẽ thấy:
```
CONTAINER ID  IMAGE                      STATUS
abc123...     amazon/dynamodb-local:...  Up 2 minutes
```

---

## 📋 Bước 6: Khởi tạo Database

```bash
npm run setup
```

Hoặc:
```bash
node scripts/setup-db.js
```

Bạn sẽ thấy output:
```
✓ Connected to DynamoDB Local
✓ Creating Products table...
✓ Products table created successfully
```

---

## 🚀 Bước 7: Chạy Ứng dụng

### Development (với auto-reload)
```bash
npm run dev
```

### Production
```bash
npm start
```

Bạn sẽ thấy:
```
╔════════════════════════════════════════════╗
║  Product Management Application Running    ║
║  Server: http://localhost:3000             ║
║  DynamoDB: http://localhost:8000           ║
╚════════════════════════════════════════════╝
```

---

## 🌐 Bước 8: Mở Trình Duyệt

Nhấn vào link hoặc gõ vào address bar:
```
http://localhost:3000
```

Bạn sẽ thấy:
- Trang danh sách sản phẩm (trống lúc đầu)
- Nút "Add Product"
- Thanh tìm kiếm

---

## ✅ Kiểm tra Cài đặt

Để đảm bảo tất cả hoạt động, kiểm tra:

```bash
# 1. Node.js installed?
node --version

# 2. npm installed?
npm --version

# 3. Docker running?
docker --version

# 4. Docker DynamoDB running?
docker ps

# 5. DynamoDB connection?
npm run test-connection

# 6. All dependencies installed?
ls node_modules | wc -l
```

---

## 🧪 Test Chức năng

Khi ứng dụng chạy:

1. **Truy cập trang chính**: http://localhost:3000
2. **Thêm sản phẩm**:
   - Click "Add Product"
   - Nhập: Name, Price, Stock
   - Upload ảnh (tùy chọn)
   - Click "Add Product"
3. **Xem sản phẩm**: Sẽ xuất hiện trong table
4. **Sửa sản phẩm**: Click icon sửa
5. **Xóa sản phẩm**: Click icon xóa
6. **Tìm kiếm**: Gõ từ khóa, click Search

---

## ⚠️ Xử lý Vấn đề Thường gặp

### "Node.js is not installed"
**Giải pháp:**
1. Download từ https://nodejs.org/
2. Cài đặt đúng cách
3. Restart Command Prompt/Terminal
4. Check: `node --version`

### "Docker is not running"
**Giải pháp:**
1. Windows: Mở Docker Desktop
2. macOS: Mở Docker từ Applications
3. Linux: `sudo systemctl start docker`
4. Check: `docker ps`

### "Cannot connect to DynamoDB"
**Giải pháp:**
```bash
docker-compose down
docker-compose up -d
docker ps
```

### "Port 3000 already in use"
**Giải pháp 1:** Dùng port khác
```bash
PORT=3001 npm run dev
```

**Giải pháp 2:** Kill process đang dùng port
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :3000
kill -9 <PID>
```

### "npm install fails"
**Giải pháp:**
```bash
npm cache clean --force
rm -rf node_modules
npm install
```

### "Permission denied"
**Giải pháp (macOS/Linux):**
```bash
sudo chown -R $(whoami) .
npm install
```

---

## 📚 File Cấu hình Quan trọng

### `.env.example`
Template cho biến môi trường

### `docker-compose.yml`
Cấu hình DynamoDB Local

### `package.json`
Dependencies và scripts

### `app.js`
File chính của ứng dụng

---

## 🎓 Kiến thức Bổ sung

### Các Script npm
```bash
npm start              # Chạy production
npm run dev           # Chạy development
npm run setup         # Khởi tạo database
npm run test-connection  # Kiểm tra kết nối
```

### Docker Commands
```bash
docker ps             # Liệt kê các container đang chạy
docker logs <name>    # Xem logs
docker-compose up -d  # Khởi động services
docker-compose down   # Dừng services
docker-compose down -v # Dừng và xóa volume
```

---

## 🎉 Hoàn tất!

Chúc mừng! Bạn đã cài đặt thành công ứng dụng.

Tiếp theo:
1. Khám phá các tính năng
2. Thêm một vài sản phẩm test
3. Tìm hiểu codebase
4. Tùy chỉnh theo sở thích

---

## 📞 Cần Giúp?

- Xem **README.md** cho tài liệu đầy đủ
- Xem **QUICK_START.md** cho cách bắt đầu nhanh
- Xem **REQUIREMENTS.md** cho yêu cầu hệ thống
- Check **logs**:
  ```bash
  npm run test-connection
  docker logs dynamodb-local
  ```

---

Happy coding! 🚀
