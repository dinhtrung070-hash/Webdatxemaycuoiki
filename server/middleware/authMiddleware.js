import { getUserById } from '../services/authService.js'

// Kiểm tra đăng nhập
export async function requireAuth(req, res, next) {

    try {

        if (!req.session.userId) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập.'
            })
        }

        const user = await getUserById(
            req.session.userId
        )

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Tài khoản không còn tồn tại.'
            })
        }

        // Lưu thông tin người dùng vào request
        req.user = user

        next()

    } catch (error) {

        console.error('Lỗi xác thực:', error.code)

        return res.status(500).json({
            success: false,
            message: 'Lỗi xác thực tài khoản.'
        })
    }
}
// Kiểm tra quyền truy cập
export function requireRole(...roles) {

    return (req, res, next) => {

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập.'
            })
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: 'Bạn không có quyền truy cập.'
            })
        }

        next()
    }
}