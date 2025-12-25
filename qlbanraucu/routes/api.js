import { Router } from 'express';
import { authController } from '../controllers/auth.controller.js';
import { createProduct, editProduct, deleteProduct } from '../controllers/sanpham.controller.js';
import { authenticate, authorizeAdmin } from '../middlewares/auth.middleware.js';
import { danhMucController } from '../controllers/danhmuc.controller.js';
import { updateRole } from '../controllers/user.controller.js';
import { addToCart, viewCart } from '../controllers/giohang.controller.js';
const router = Router();

// Route Đăng ký
router.post('/register', authController.register);
// Route Đăng nhập
router.post('/login', authController.login);
// --- Các route chỉ ADMIN mới làm được ---
router.post('/admin/products', authenticate, authorizeAdmin, createProduct);
router.put('/admin/products/:id', authenticate, authorizeAdmin, editProduct);
router.delete('/admin/products/:id', authenticate, authorizeAdmin, deleteProduct);
// API Cấp quyền: Chỉ Admin mới có quyền thực hiện
router.patch('/admin/assign-role', authenticate, authorizeAdmin, updateRole);
// Route Danh mục
router.get('/categories', danhMucController.getCategories); // Công khai
router.post('/admin/categories', authenticate, authorizeAdmin, danhMucController.createCategory); // Chỉ Admin
export default router;
// Route Giỏ hàng (Cần đăng nhập)
router.post('/cart/add', authenticate, addToCart);
router.get('/cart', authenticate, viewCart);