import { gioHangRepository } from '../repositories/giohang.repository.js';

const addToCart = async (userId, productId, quantity) => {
    const existingItem = await gioHangRepository.findItemInCart(userId, productId);
    
    if (existingItem) {
        const newQuantity = existingItem.so_luong + quantity;
        return await gioHangRepository.updateQuantity(userId, productId, newQuantity);
    }
    
    return await gioHangRepository.addItem(userId, productId, quantity);
};

const getCart = async (userId) => {
    return await gioHangRepository.getCartByUser(userId);
};

export const gioHangService = { addToCart, getCart };