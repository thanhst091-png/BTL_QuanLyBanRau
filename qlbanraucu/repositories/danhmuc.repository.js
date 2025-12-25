import pool from '../configs/database.js';

const getAll = async () => {
    const [rows] = await pool.query("SELECT * FROM danh_muc");
    return rows;
};

const create = async (ten_danh_muc) => {
    const [result] = await pool.query(
        "INSERT INTO danh_muc (ten_danh_muc) VALUES (?)",
        [ten_danh_muc]
    );
    return result.insertId;
};

const findByName = async (name) => {
    const [rows] = await pool.query("SELECT * FROM danh_muc WHERE ten_danh_muc = ?", [name]);
    return rows[0];
};

export const danhMucRepository = { getAll, create, findByName };