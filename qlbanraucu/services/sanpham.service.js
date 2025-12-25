import { sanPhamRepository } from '../repositories/sanpham.repository.js';

const addProduct = async (data) => {
    // 1. Kiểm tra xem tên sản phẩm đã tồn tại chưa
    const existingProduct = await sanPhamRepository.findByName(data.ten_san_pham);
    
    if (existingProduct) {
        throw new Error(`Sản phẩm với tên "${data.ten_san_pham}" đã tồn tại trong hệ thống!`);
    }

    // 2. Nếu không trùng thì mới tiến hành tạo mới
    return await sanPhamRepository.create(data);
};

const updateProduct = async (id, data) => {
    // 1. Nếu Admin đổi tên sản phẩm, phải kiểm tra xem tên mới có trùng với sản phẩm KHÁC không
    if (data.ten_san_pham) {
        const duplicateProduct = await sanPhamRepository.findByNameExcludingId(data.ten_san_pham, id);
        if (duplicateProduct) {
            throw new Error(`Không thể cập nhật! Tên "${data.ten_san_pham}" đã được sử dụng cho sản phẩm khác.`);
        }
    }

    return await sanPhamRepository.update(id, data);
};

const deleteProduct = async (id) => {
    return await sanPhamRepository.remove(id);
};

export const sanPhamService = { addProduct, updateProduct, deleteProduct };