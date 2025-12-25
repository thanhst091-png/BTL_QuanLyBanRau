import { userService } from '../services/user.service.js';

export const updateRole = async (req, res) => {
    try {
        const { userId, newRole } = req.body; // Lấy ID người dùng cần đổi và vai trò mới

        await userService.changeUserRole(userId, newRole);

        res.status(200).json({
            success: true,
            message: `Đã cập nhật vai trò của người dùng thành ${newRole} thành công!`
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};