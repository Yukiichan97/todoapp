# 📝 Frontend Todo App

Ứng dụng quản lý công việc (Todo App) được xây dựng bằng **React.js** với tích hợp API backend, giao diện hiện đại và trải nghiệm người dùng mượt mà.

![Todo App Demo](https://img.shields.io/badge/React-18+-blue?logo=react)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3+-06B6D4?logo=tailwindcss)
![Lucide Icons](https://img.shields.io/badge/Icons-Lucide_React-orange)


## 🚀 Cài đặt và Chạy

### Yêu cầu hệ thống
- **Node.js**: >= 16.0.0
- **npm**: >= 8.0.0

### Bước 1: Clone repository
```bash
git clone <repository-url>
cd frontend_todoapp
```

### Bước 2: Cài đặt dependencies
```bash
npm install
```

### Bước 3: Cấu hình API
Tạo file `src/api/api.ip.js` và cấu hình API endpoint:

```javascript
// src/api/api.ip.js
const api_ip = "http://localhost:8080"; // Thay đổi theo server của bạn
export default api_ip;
```

### Bước 4: Chạy ứng dụng
```bash
npm start
```

Ứng dụng sẽ chạy tại: `http://localhost:3000`

## 📁 Cấu trúc dự án

```
src/
├── components/           # UI Components
│   ├── Stats/           # Thống kê công việc
│   │   ├── Stats.js
│   │   └── index.js
│   ├── TaskForm/        # Form thêm công việc
│   │   ├── TaskForm.js
│   │   └── index.js
│   ├── TaskList/        # Danh sách công việc
│   │   ├── TaskList.js
│   │   ├── TaskItem.js
│   │   └── index.js
│   └── common/          # Components dùng chung
│       ├── LoadingSpinner.js
│       └── ErrorMessage.js
├── hooks/               # Custom React Hooks
│   └── useTasks.js      # Hook quản lý tasks
├── api/                 # API Integration
│   ├── tasks.api.js     # CRUD operations
│   └── api.ip.js        # API configuration
├── App.js              # Main App component
└── index.js            # Entry point
```

## 🛠️ Stack công nghệ

### Frontend
- **React 18+**: Thư viện UI chính
- **React Hooks**: State management hiện đại
- **TailwindCSS**: Utility-first CSS framework
- **Lucide React**: Icon system đẹp và nhẹ

### API Integration
- **Fetch API**: HTTP client tích hợp sẵn
- **Error Handling**: Xử lý lỗi đầy đủ
- **Loading States**: Feedback cho người dùng

### Development
- **Create React App**: Build tool
- **ES6+**: JavaScript hiện đại
- **Component Architecture**: Tổ chức code tốt

## 📋 API Endpoints

Ứng dụng tương tác với backend qua các API endpoints:

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| `GET` | `/tasks` | Lấy danh sách công việc |
| `POST` | `/tasks` | Tạo công việc mới |
| `PUT` | `/tasks/{id}` | Cập nhật trạng thái công việc |
| `DELETE` | `/tasks/{id}` | Xóa công việc |

### Cấu trúc dữ liệu Task
```json
{
  "id": 1,
  "title": "Làm bài tập React",
  "description": "Hoàn thiện Todo App với API",
  "complete": false
}
```

## 🔄 Workflow sử dụng

1. **Khởi động**: App tự động load danh sách công việc từ API
2. **Thêm task**: Click "Thêm công việc" → Điền form → Submit
3. **Hoàn thành task**: Click vào checkbox bên trái task
4. **Xóa task**: Click icon X → Xác nhận xóa
5. **Refresh**: Click "Tải lại danh sách" để sync với server