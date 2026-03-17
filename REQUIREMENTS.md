# System Requirements - Product Management System

## 📋 Yêu cầu tối thiểu

### Hệ điều hành
- Windows 7+ / macOS 10.12+ / Ubuntu 16.04+

### Phần mềm bắt buộc
- **Node.js**: v14.0.0 hoặc cao hơn
  - Download: https://nodejs.org/
  - Check: `node --version`

- **npm**: v6.0.0 hoặc cao hơn (đã bao gồm với Node.js)
  - Check: `npm --version`

- **Docker & Docker Compose**:
  - Windows: Docker Desktop for Windows
  - macOS: Docker Desktop for Mac
  - Linux: Install docker + docker-compose
  - Download: https://www.docker.com/
  - Check: 
    ```bash
    docker --version
    docker-compose --version
    ```

### Cổng mạng
- **Port 3000**: Ứng dụng Express (đảm bảo không bị occupied)
- **Port 8000**: DynamoDB Local (đảm bảo không bị occupied)

### Dung lượng ổ cứng
- Tối thiểu 500MB cho Docker images
- Tối thiểu 100MB cho Node.js modules
- Tối thiểu 50MB cho uploads

### RAM
- Tối thiểu 2GB
- Khuyên dùng 4GB hoặc cao hơn

### CPU
- Tối thiểu 1 core
- Khuyên dùng 2 cores hoặc cao hơn

---

## 🛠️ Cài đặt

### 1. Cài Node.js
```bash
# Windows/macOS: Download từ https://nodejs.org/

# Linux (Ubuntu):
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

Kiểm tra:
```bash
node --version
npm --version
```

### 2. Cài Docker

#### Windows
- Download Docker Desktop from https://www.docker.com/products/docker-desktop
- Chạy installer
- Restart máy
- Kiểm tra: `docker --version`

#### macOS
- Download Docker Desktop from https://www.docker.com/products/docker-desktop
- Cài đặt
- Kiểm tra: `docker --version`

#### Linux (Ubuntu)
```bash
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER
newgrp docker

# Cài Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

Kiểm tra:
```bash
docker --version
docker-compose --version
```

### 3. Clone/Tải Project
```bash
cd /path/to/project
```

### 4. Cài Dependencies
```bash
npm install
```

Các dependencies sẽ được cài vào thư mục `node_modules/`:
- express@^4.18.2 - Web framework
- ejs@^3.1.9 - Template engine
- aws-sdk@^2.1500.0 - AWS DynamoDB SDK
- multer@^1.4.5 - File upload
- uuid@^9.0.0 - Generate unique IDs
- express-session@^1.17.3 - Session management
- body-parser@^1.20.2 - Request body parser

### 5. Khởi động Docker DynamoDB
```bash
docker-compose up -d
```

Kiểm tra:
```bash
docker ps
# Sẽ thấy container: dynamodb-local
```

### 6. Khởi tạo Database
```bash
npm run setup
# hoặc
node scripts/setup-db.js
```

### 7. Chạy Ứng dụng
```bash
npm run dev
# hoặc npm start
```

---

## ✅ Hlist Kiểm tra

Chạy các lệnh này để kiểm tra:

```bash
# 1. Kiểm tra Node.js
node --version

# 2. Kiểm tra npm
npm --version

# 3. Kiểm tra Docker
docker --version
docker-compose --version

# 4. Kiểm tra Docker DynamoDB chạy
docker ps

# 5. Kiểm tra kết nối DynamoDB
npm run test-connection

# 6. Kiểm tra dependencies
npm list
```

---

## 🔧 Environment Variables

Tạo file `.env`:
```env
PORT=3000
NODE_ENV=development
DYNAMODB_ENDPOINT=http://localhost:8000
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=local
AWS_SECRET_ACCESS_KEY=local
MAX_FILE_SIZE=5242880
```

---

## 🚨 Xử lý Vấn đề

### Docker không chạy được?
```bash
# Restart Docker daemon
docker-compose down
docker-compose up -d

# Kiểm tra logs
docker logs dynamodb-local
```

### Port 3000 đã bị occupied?
```bash
# Windows
netstat -ano | findstr :3000

# macOS/Linux
lsof -i :3000

# Thay đổi PORT trong app.js hoặc .env
```

### Port 8000 đã bị occupied?
```bash
# Thay đổi trong docker-compose.yml hoặc .env
```

### npm install fails?
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules
rm -rf node_modules

# Cài lại
npm install
```

---

## 📞 Support

Nếu gặp vấn đề:

1. Kiểm tra requirements ở trên
2. Chạy `npm run test-connection`
3. Kiểm tra logs: `docker logs dynamodb-local`
4. Xem README.md để tài liệu đầy đủ

---

Made with ❤️
