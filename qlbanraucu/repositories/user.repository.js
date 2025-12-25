import pool from '../configs/database.js';

const findByEmail = async (email) => {
    const [rows] = await pool.query("SELECT * FROM nguoi_dung WHERE email = ?", [email]);
    return rows[0]; // Trả về người dùng đầu tiên tìm thấy
};

const create = async (userData) => {
    const { ho_ten, email, mat_khau, so_dien_thoai, dia_chi } = userData;
    const [result] = await pool.query(
        "INSERT INTO nguoi_dung (ho_ten, email, mat_khau, so_dien_thoai, dia_chi) VALUES (?, ?, ?, ?, ?)",
        [ho_ten, email, mat_khau, so_dien_thoai, dia_chi]
    );
    return result.insertId;
};
const findById = async (id) => {
    const [rows] = await pool.query("SELECT * FROM nguoi_dung WHERE ma_nguoi_dung = ?", [id]);
    return rows[0];
};

const updateRole = async (id, newRole) => {
    await pool.query(
        "UPDATE nguoi_dung SET vai_tro = ? WHERE ma_nguoi_dung = ?",
        [newRole, id]
    );
};
export const userRepository = { findByEmail, create, findById, updateRole };