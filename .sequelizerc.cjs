const path = require("path"); // import module path của nodejs, xử lý đường dẫn file cho đúng với mọi hệ điều hành

module.exports = {
  // exports đối tượng cho cho sequelize cli
  config: path.resolve("src/config", "config.json"), // chỉ đường dẫn tới file config database, cấu hình DB
  "models-path": path.resolve("src/models"), // chỉ thư mục chứa models
  "seeders-path": path.resolve("src/seeders"), // nơi chứa seed data, đổ dữ liệu mẫu vào DB
  "migrations-path": path.resolve("src/migrations"), // nơi chứa migrations, file tạo sửa xóa bảng
};
