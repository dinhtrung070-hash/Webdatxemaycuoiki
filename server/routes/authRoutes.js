import express from 'express'
import {
    requireAuth,
    requireRole
} from '../middleware/authMiddleware.js'

import {
    register,
    login,
    getMe,
    logout,
    editProfile,
    editLicense,
    editPassword
} from '../controllers/authController.js'

const router = express.Router()

// Đăng ký
router.post('/register', register)

// Đăng nhập
router.post('/login', login)

// Kiểm tra phiên đăng nhập
router.get('/me', getMe)

// Đăng xuất
router.post('/logout', logout)

// Cập nhật thông tin cá nhân
router.patch(
    '/profile',
    requireAuth,
    requireRole('customer'),
    editProfile
)
// Cập nhật giấy phép lái xe
router.patch(
    '/license',
    requireAuth,
    requireRole('customer'),
    editLicense
)
// Đổi mật khẩu
router.patch(
    '/password',
    requireAuth,
    editPassword
)
export default router