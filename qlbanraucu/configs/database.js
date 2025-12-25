import mysql from 'mysql2/promise';
import 'dotenv/config';

const pool = mysql.createPool({
    host: process.env.MYSQL_HOST || "localhost",
    port: process.env.MYSQL_PORT || 3306,
    user: process.env.MYSQL_USERNAME || "root",
    password: process.env.MYSQL_PASSWORD || "Thanh@2005",
    database: process.env.MYSQL_DBNAME || "btl_quanlybanhang",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Kiểm tra kết nối
pool.getConnection()
    .then(() => console.log("✅ Kết nối MySQL thành công theo chuẩn ES Modules"))
    .catch((err) => console.error("❌ Lỗi kết nối MySQL:", err.message));

export default pool;