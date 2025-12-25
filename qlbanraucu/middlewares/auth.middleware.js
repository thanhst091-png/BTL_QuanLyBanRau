import jwt from 'jsonwebtoken';

export const authenticate = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: "Bạn cần đăng nhập!" });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // Lưu thông tin user vào request
        next();
    } catch (error) {
        res.status(403).json({ message: "Token không hợp lệ hoặc đã hết hạn!" });
    }
};

export const authorizeAdmin = (req, res, next) => {
    if (req.user.vai_tro !== 'admin') {
        return res.status(403).json({ message: "Chỉ Admin mới có quyền thực hiện hành động này!" });
    }
    next();
};