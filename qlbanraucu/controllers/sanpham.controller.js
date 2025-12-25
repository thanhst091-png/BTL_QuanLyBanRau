import { sanPhamService } from '../services/sanpham.service.js';

export const createProduct = async (req, res) => {
    try {
        const id = await sanPhamService.addProduct(req.body);
        res.status(201).json({ success: true, message: "Thêm rau củ thành công!", id });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const editProduct = async (req, res) => {
    try {
        await sanPhamService.updateProduct(req.params.id, req.body);
        res.json({ success: true, message: "Cập nhật sản phẩm thành công!" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const deleteProduct = async (req, res) => {
    try {
        await sanPhamService.deleteProduct(req.params.id);
        res.json({ success: true, message: "Đã xóa sản phẩm!" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};