import pool from '../configs/database.js';

const getAll = async () => {
    const [rows] = await pool.query("SELECT * FROM san_pham");
    return rows;
};

const create = async (data) => {
    const { ma_danh_muc, ten_san_pham, gia_ban, gia_goc, don_vi_tinh, nguon_goc, anh_dai_dien, mo_ta } = data;
    const [result] = await pool.query(
        "INSERT INTO san_pham (ma_danh_muc, ten_san_pham, gia_ban, gia_goc, don_vi_tinh, nguon_goc, anh_dai_dien, mo_ta) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [ma_danh_muc, ten_san_pham, gia_ban, gia_goc, don_vi_tinh, nguon_goc, anh_dai_dien, mo_ta]
    );
    return result.insertId;
};

const update = async (id, data) => {
    const { ma_danh_muc, ten_san_pham, gia_ban, gia_goc, don_vi_tinh, nguon_goc, anh_dai_dien, mo_ta } = data;
    await pool.query(
        "UPDATE san_pham SET ma_danh_muc=?, ten_san_pham=?, gia_ban=?, gia_goc=?, don_vi_tinh=?, nguon_goc=?, anh_dai_dien=?, mo_ta=? WHERE ma_san_pham=?",
        [ma_danh_muc, ten_san_pham, gia_ban, gia_goc, don_vi_tinh, nguon_goc, anh_dai_dien, mo_ta, id]
    );
};

const remove = async (id) => {
    await pool.query("DELETE FROM san_pham WHERE ma_san_pham = ?", [id]);
};

const findByName = async (ten_san_pham) => {
    const [rows] = await pool.query("SELECT * FROM san_pham WHERE ten_san_pham = ?", [ten_san_pham]);
    return rows[0];
};

const findByNameExcludingId = async (ten_san_pham, id) => {
    const [rows] = await pool.query(
        "SELECT * FROM san_pham WHERE ten_san_pham = ? AND ma_san_pham != ?", 
        [ten_san_pham, id]
    );
    return rows[0];
};

// SỬA LẠI ĐOẠN NÀY: Liệt kê các hàm, KHÔNG liệt kê tên sanPhamRepository vào trong
export const sanPhamRepository = { 
    getAll, 
    create, 
    update, 
    remove, 
    findByName, 
    findByNameExcludingId 
};