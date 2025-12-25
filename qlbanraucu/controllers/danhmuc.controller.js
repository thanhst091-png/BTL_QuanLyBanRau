import { danhMucService } from '../services/danhmuc.service.js';

const getCategories = async (req, res) => {
    try {
        const data = await danhMucService.fetchAllCategories();
        res.json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const createCategory = async (req, res) => {
    try {
        const { ten_danh_muc } = req.body;
        const id = await danhMucService.addCategory(ten_danh_muc);
        res.status(201).json({ success: true, message: "Thêm danh mục thành công", id });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

export const danhMucController = { getCategories, createCategory };