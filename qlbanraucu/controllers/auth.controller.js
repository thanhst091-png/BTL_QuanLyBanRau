import { userService } from '../services/user.service.js';

const register = async (req, res) => {
    try {
        const userId = await userService.register(req.body);
        res.status(201).json({
            success: true,
            message: "Đăng ký tài khoản thành công!",
            data: { userId }
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};
const login = async (req, res) => {
    try {
        const { email, mat_khau } = req.body;
        const result = await userService.login(email, mat_khau);
        
        res.status(200).json({
            success: true,
            message: "Đăng nhập thành công!",
            ...result
        });
    } catch (error) {
        res.status(401).json({
            success: false,
            message: error.message
        });
    }
};

export const authController = { register, login };