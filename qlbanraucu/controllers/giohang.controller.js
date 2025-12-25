import { gioHangService } from '../services/giohang.service.js';

export const addToCart = async (req, res) => {
    try {
        const { ma_san_pham, so_luong } = req.body;
        const ma_nguoi_dung = req.user.id; // Lấy từ token sau khi authenticate

        await gioHangService.addToCart(ma_nguoi_dung, ma_san_pham, so_luong || 1);
        res.json({ success: true, message: "Đã thêm rau vào giỏ hàng!" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const viewCart = async (req, res) => {
    try {
        const data = await gioHangService.getCart(req.user.id);
        res.json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};