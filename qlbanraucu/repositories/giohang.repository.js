import pool from '../configs/database.js';

// Tìm sản phẩm trong giỏ của một người dùng cụ thể
const findItemInCart = async (userId, productId) => {
    const [rows] = await pool.query(
        "SELECT * FROM gio_hang WHERE ma_nguoi_dung = ? AND ma_san_pham = ?",
        [userId, productId]
    );
    return rows[0];
};

// Thêm mới sản phẩm vào giỏ
const addItem = async (userId, productId, quantity) => {
    await pool.query(
        "INSERT INTO gio_hang (ma_nguoi_dung, ma_san_pham, so_luong) VALUES (?, ?, ?)",
        [userId, productId, quantity]
    );
};

// Cập nhật số lượng sản phẩm đã có trong giỏ
const updateQuantity = async (userId, productId, newQuantity) => {
    await pool.query(
        "UPDATE gio_hang SET so_luong = ? WHERE ma_nguoi_dung = ? AND ma_san_pham = ?",
        [newQuantity, userId, productId]
    );
};

// Lấy danh sách sản phẩm trong giỏ (Kèm thông tin tên rau, giá, ảnh từ bảng san_pham)
const getCartByUser = async (userId) => {
    const [rows] = await pool.query(
        `SELECT g.ma_gio_hang, g.so_luong, s.ten_san_pham, s.gia_ban, s.anh_dai_dien, s.don_vi_tinh 
         FROM gio_hang g 
         JOIN san_pham s ON g.ma_san_pham = s.ma_san_pham 
         WHERE g.ma_nguoi_dung = ?`,
        [userId]
    );
    return rows;
};

// Xóa 1 sản phẩm khỏi giỏ
const removeItem = async (userId, productId) => {
    await pool.query("DELETE FROM gio_hang WHERE ma_nguoi_dung = ? AND ma_san_pham = ?", [userId, productId]);
};

export const gioHangRepository = { findItemInCart, addItem, updateQuantity, getCartByUser, removeItem };