import {
    registerUser,
    loginUser,
    getUserById,
    updateProfile,
    updateLicense,
    changePassword
} from '../services/authService.js'

// Xử lý đăng ký
export async function register(req, res) {

    try {

        const {
            fullName,
            phone,
            password,
            confirmPassword,
            terms
        } = req.body ?? {}

        const errors = {}

        // Kiểm tra họ tên
        if (
            typeof fullName !== 'string' ||
            !fullName.trim()
        ) {

            errors.fullName = 'Vui lòng nhập họ và tên.'

        } else if (fullName.trim().length > 100) {

            errors.fullName = 'Họ tên không quá 100 ký tự.'
        }

        // Kiểm tra số điện thoại
        if (
            typeof phone !== 'string' ||
            !/^0\d{9}$/.test(phone.trim())
        ) {

            errors.phone =
                'Nhập 10 chữ số, bắt đầu bằng số 0.'
        }

        // Kiểm tra mật khẩu
        if (
            typeof password !== 'string' ||
            !password.trim()
        ) {

            errors.password = 'Vui lòng nhập mật khẩu.'

        } else if (password.length < 8) {

            errors.password =
                'Mật khẩu phải có ít nhất 8 ký tự.'

        } else if (Buffer.byteLength(password, 'utf8') > 72) {

            errors.password =
                'Mật khẩu không được vượt quá 72 byte.'
        }

        // Kiểm tra mật khẩu nhập lại
        if (!confirmPassword) {

            errors.confirmPassword =
                'Vui lòng nhập lại mật khẩu.'

        } else if (password !== confirmPassword) {

            errors.confirmPassword =
                'Hai mật khẩu chưa khớp.'
        }

        // Kiểm tra điều khoản
        if (terms !== true) {

            errors.terms =
                'Bạn cần đồng ý với điều khoản sử dụng.'
        }

        // Trả về các lỗi nhập liệu
        if (Object.keys(errors).length > 0) {

            return res.status(400).json({
                success: false,
                errors
            })
        }

        // Tạo tài khoản
        const user = await registerUser(
            fullName.trim(),
            phone.trim(),
            password
        )

        return res.status(201).json({
            success: true,
            message: 'Đăng ký tài khoản thành công!',
            data: user
        })

    } catch (error) {

        // Số điện thoại đã tồn tại
        if (error.code === 'ER_DUP_ENTRY') {

            return res.status(409).json({
                success: false,
                errors: {
                    phone: 'Số điện thoại đã được đăng ký.'
                }
            })
        }

        console.error('Lỗi đăng ký:', error.code)

        return res.status(500).json({
            success: false,
            message: 'Không thể tạo tài khoản.'
        })
    }
}
// Đăng nhập
export async function login(req, res) {

    try {

        const {
            phone,
            password,
            remember
        } = req.body ?? {}

        // Kiểm tra dữ liệu
        if (
            typeof phone !== 'string' ||
            !/^0\d{9}$/.test(phone.trim()) ||
            typeof password !== 'string' ||
            !password ||
            Buffer.byteLength(password, 'utf8') > 72
        ) {

            return res.status(400).json({
                success: false,
                message: 'Thông tin đăng nhập không hợp lệ.'
            })
        }

        // Kiểm tra tài khoản
        const user = await loginUser(
            phone.trim(),
            password
        )

        if (!user) {

            return res.status(401).json({
                success: false,
                message: 'Số điện thoại hoặc mật khẩu không đúng.'
            })
        }

        // Tạo lại session sau khi xác thực
        await new Promise((resolve, reject) => {

            req.session.regenerate(error => {
                if (error) reject(error)
                else resolve()
            })

        })

        // Lưu ID người dùng vào session
        req.session.userId = user.id

        // Ghi nhớ đăng nhập
        if (remember === true) {

            req.session.cookie.maxAge =
                7 * 24 * 60 * 60 * 1000

        } else {

            req.session.cookie.maxAge = null
        }

        // Lưu session vào MySQL
        await new Promise((resolve, reject) => {

            req.session.save(error => {
                if (error) reject(error)
                else resolve()
            })

        })

        return res.status(200).json({
            success: true,
            message: 'Đăng nhập thành công!',
            data: user
        })

    } catch (error) {

        console.error('Lỗi đăng nhập:', error.code)

        return res.status(500).json({
            success: false,
            message: 'Không thể đăng nhập lúc này.'
        })
    }
}
// Kiểm tra phiên đăng nhập
export async function getMe(req, res) {

    try {

        if (!req.session.userId) {

            return res.status(401).json({
                success: false,
                message: 'Bạn chưa đăng nhập.'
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

        return res.status(200).json({
            success: true,
            data: user
        })

    } catch (error) {

        console.error('Lỗi kiểm tra phiên:', error.code)

        return res.status(500).json({
            success: false,
            message: 'Không thể kiểm tra phiên đăng nhập.'
        })
    }
}
// Đăng xuất
export function logout(req, res) {

    req.session.destroy(error => {

        if (error) {

            return res.status(500).json({
                success: false,
                message: 'Không thể đăng xuất.'
            })
        }

        // Xóa cookie trên trình duyệt
        res.clearCookie('rong.sid', { path: '/' })

        return res.status(200).json({
            success: true,
            message: 'Đăng xuất thành công!'
        })
    })
}
// Cập nhật thông tin cá nhân
export async function editProfile(req, res) {

    try {

        const { fullName, phone } = req.body ?? {}

        // Kiểm tra họ tên
        if (
            typeof fullName !== 'string' ||
            !fullName.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng nhập họ và tên.'
            })
        }

        const name = fullName.trim().replace(/\s+/g, ' ')

        if (name.length > 100) {
            return res.status(400).json({
                success: false,
                message: 'Họ tên không quá 100 ký tự.'
            })
        }

        // Kiểm tra số điện thoại
        if (
            phone !== undefined &&
            typeof phone !== 'string'
        ) {
            return res.status(400).json({
                success: false,
                message: 'Số điện thoại không hợp lệ.'
            })
        }

        const number = phone?.trim() || ''

        if (number && !/^0\d{9}$/.test(number)) {
            return res.status(400).json({
                success: false,
                message: 'Nhập 10 chữ số, bắt đầu bằng số 0.'
            })
        }

        // Cập nhật database
        const user = await updateProfile(
            req.user.id,
            name,
            number
        )

        return res.status(200).json({
            success: true,
            message: 'Cập nhật hồ sơ thành công!',
            data: user
        })

    } catch (error) {

        // Trùng số điện thoại
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                success: false,
                message: 'Số điện thoại đã được sử dụng.'
            })
        }

        console.error('Lỗi cập nhật hồ sơ:', error.code)

        return res.status(500).json({
            success: false,
            message: 'Không thể cập nhật hồ sơ.'
        })
    }
}
function validIssueDate(value) {
    if (typeof value !== 'string' || !/^[1-9]\d{3}-\d{2}-\d{2}$/.test(value)) {
        return false
    }

    const date = new Date(value + 'T00:00:00Z')
    if (Number.isNaN(date.getTime())) return false
    if (date.toISOString().slice(0, 10) !== value) return false

    // Ngày hiện tại ở Việt Nam (UTC+7)
    const today = new Date(Date.now() + 7 * 3600000)
        .toISOString().slice(0, 10)

    return value <= today}

export async function editLicense(req, res) {
    const { number = '', grade, issued } = req.body ?? {}

    function invalid(message) {
        return res.status(400).json({ success: false, message })
    }

    if (typeof number !== 'string') {
        return invalid('Số giấy phép không hợp lệ.')
    }

    const digits = number.trim()

    if (!digits && !req.user.licenseLast4) {
        return invalid('Vui lòng nhập số giấy phép lần đầu.')
    }

    if (digits && !/^\d{12}$/.test(digits)) {
        return invalid('Số giấy phép cần đủ 12 chữ số.')
    }

    if (!['A1', 'A2', 'A'].includes(grade)) {
        return invalid('Hạng giấy phép không hợp lệ.')
    }

    if (!validIssueDate(issued)) {
        return invalid('Chọn ngày cấp hợp lệ từ hôm nay trở về trước.')
    }

    try {
        const user = await updateLicense(req.user.id, digits, grade, issued)
        if (!user) {
            return res.status(401).json({
                success: false, message: 'Tài khoản không còn tồn tại.'
            })
        }

        return res.json({ success: true, data: user })
    } catch (error) {
        console.error('Lỗi cập nhật giấy phép:', error.code)
        return res.status(500).json({
            success: false, message: 'Không thể lưu giấy phép.'
        })
    }
}
// Xử lý đổi mật khẩu
export async function editPassword(req, res) {

    try {

        const {
            currentPassword,
            newPassword,
            confirmPassword
        } = req.body ?? {}

        // Kiểm tra mật khẩu hiện tại
        if (
            typeof currentPassword !== 'string' ||
            !currentPassword.trim() ||
            Buffer.byteLength(currentPassword, 'utf8') > 72
        ) {
            return res.status(400).json({
                success: false,
                message: 'Mật khẩu hiện tại không hợp lệ.'
            })
        }

        // Kiểm tra mật khẩu mới
        if (
            typeof newPassword !== 'string' ||
            !newPassword.trim() ||
            newPassword.length < 8
        ) {
            return res.status(400).json({
                success: false,
                message: 'Mật khẩu mới cần ít nhất 8 ký tự.'
            })
        }

        if (Buffer.byteLength(newPassword, 'utf8') > 72) {
            return res.status(400).json({
                success: false,
                message: 'Mật khẩu không được vượt quá 72 byte.'
            })
        }

        // Kiểm tra trùng mật khẩu cũ
        if (currentPassword === newPassword) {
            return res.status(400).json({
                success: false,
                message: 'Mật khẩu mới đang trùng mật khẩu cũ.'
            })
        }

        // Kiểm tra xác nhận mật khẩu
        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: 'Hai mật khẩu mới chưa khớp.'
            })
        }

        const success = await changePassword(
            req.user.id,
            currentPassword,
            newPassword
        )

        if (!success) {
            return res.status(400).json({
                success: false,
                message: 'Mật khẩu hiện tại không chính xác.'
            })
        }

        return res.status(200).json({
            success: true,
            message: 'Đổi mật khẩu thành công!'
        })

    } catch (error) {

        console.error('Lỗi đổi mật khẩu:', error.code)

        return res.status(500).json({
            success: false,
            message: 'Không thể đổi mật khẩu.'
        })
    }
}