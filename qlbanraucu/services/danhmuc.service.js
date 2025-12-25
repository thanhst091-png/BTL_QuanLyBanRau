import { danhMucRepository } from '../repositories/danhmuc.repository.js';

const fetchAllCategories = async () => {
    return await danhMucRepository.getAll();
};

const addCategory = async (ten_danh_muc) => {
    // Kiểm tra trùng tên
    const existing = await danhMucRepository.findByName(ten_danh_muc);
    if (existing) {
        throw new Error("Tên danh mục này đã tồn tại!");
    }
    return await danhMucRepository.create(ten_danh_muc);
};

export const danhMucService = { fetchAllCategories, addCategory };