import { userRepository } from '../repositories/user.repository.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const register = async (userData) => {
    // 1. Kiểm tra email đã tồn tại chưa
    const existingUser = await userRepository.findByEmail(userData.email);
    if (existingUser) {
        throw new Error("Email này đã được sử dụng!");
    }

    // 2. Mã hóa mật khẩu
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(userData.mat_khau, salt);

    // 3. Lưu vào database
    const newUser = {
        ...userData,
        mat_khau: hashedPassword
    };

    return await userRepository.create(newUser);
};
const login = async (email, mat_khau) => {
    // 1. Kiểm tra người dùng có tồn tại không
    const user = await userRepository.findByEmail(email);
    if (!user) {
        throw new Error("Email hoặc mật khẩu không chính xác!");
    }

    // 2. Kiểm tra mật khẩu (so sánh pass nhập vào với pass đã mã hóa trong DB)
    const isMatch = await bcrypt.compare(mat_khau, user.mat_khau);
    if (!isMatch) {
        throw new Error("Email hoặc mật khẩu không chính xác!");
    }

    // 3. Tạo JWT Token
    const token = jwt.sign(
        { id: user.ma_nguoi_dung, vai_tro: user.vai_tro },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    // Trả về thông tin user (không kèm mật khẩu) và token
    const { mat_khau: _, ...userWithoutPass } = user;
    return { user: userWithoutPass, token };
};
const changeUserRole = async (userId, newRole) => {
    // 1. Kiểm tra vai trò có hợp lệ không
    const validRoles = ['khach_hang', 'admin', 'nhan_vien'];
    if (!validRoles.includes(newRole)) {
        throw new Error("Vai trò không hợp lệ!");
    }

    // 2. Kiểm tra người dùng mục tiêu có tồn tại không
    const user = await userRepository.findById(userId);
    if (!user) {
        throw new Error("Không tìm thấy người dùng này!");
    }

    // 3. Cập nhật vai trò
    return await userRepository.updateRole(userId, newRole);
};
export const userService = { register, login, changeUserRole };