import {
    createRental,
    getRentalByCode,
    getMyRentals,
    cancelRental
} from '../services/rentalService.js'
// Kiểm tra định dạng ngày giờ
function isValidDateTime(value) {

    if (typeof value !== 'string') {
        return false
    }

    const pattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/

    if (!pattern.test(value)) {
        return false
    }

    const date = new Date(value + ':00Z')

    return Number.isFinite(date.getTime())
        && date.toISOString().slice(0, 16) === value
}
// Xử lý đặt thuê xe
export async function bookVehicle(req, res) {

    try {

        const {
            code,
            pickup,
            dropoff,
            note = '',
            confirmed
        } = req.body ?? {}

        // Kiểm tra mã xe
        if (
            typeof code !== 'string' ||
            !code.trim() ||
            code.trim().length > 10
        ) {
            return res.status(400).json({
                success: false,
                message: 'Mã xe không hợp lệ.'
            })
        }

        // Kiểm tra định dạng ngày giờ
        if (
            !isValidDateTime(pickup) ||
            !isValidDateTime(dropoff)
        ) {
            return res.status(400).json({
                success: false,
                message: 'Ngày giờ thuê không hợp lệ.'
            })
        }

        // Giờ Việt Nam
        const start = new Date(pickup + ':00+07:00')

        const end = new Date(dropoff + ':00+07:00')

        // Kiểm tra giờ nhận xe
        if (start.getTime() <= Date.now()) {

            return res.status(400).json({
                success: false,
                message: 'Giờ nhận xe phải ở trong tương lai.'
            })
        }

        // Kiểm tra giờ trả xe
        if (end <= start) {

            return res.status(400).json({
                success: false,
                message: 'Giờ trả xe phải sau giờ nhận xe.'
            })
        }

        // Kiểm tra ghi chú
        if (
            typeof note !== 'string' ||
            note.length > 300
        ) {
            return res.status(400).json({
                success: false,
                message: 'Ghi chú không được vượt quá 300 ký tự.'
            })
        }

        // Kiểm tra xác nhận thông tin
        if (confirmed !== true) {

            return res.status(400).json({
                success: false,
                message: 'Vui lòng xác nhận thông tin thuê xe.'
            })
        }

        // Gọi service tạo đơn thuê
        const result = await createRental(
            req.user.id,
            code.trim(),
            pickup,
            dropoff,
            note.trim()
        )

        // Đặt xe thất bại
        if (!result.success) {

            return res.status(result.status).json({
                success: false,
                message: result.message
            })
        }

        // Đặt xe thành công
        return res.status(201).json({
            success: true,
            message: 'Đặt xe thành công!',
            data: result.data
        })

    } catch (error) {

        console.error('Lỗi đặt thuê xe:', error.code)

        return res.status(500).json({
            success: false,
            message: 'Không thể đặt xe. Vui lòng thử lại.'
        })
    }
}
// Xem chi tiết đơn thuê
export async function getRentalDetail(req, res) {

    try {

        const { rentalCode } = req.params

        const rental = await getRentalByCode(
            rentalCode,
            req.user.id
        )

        if (!rental) {

            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy đơn thuê.'
            })
        }

        return res.status(200).json({
            success: true,
            data: rental
        })

    } catch (error) {

        console.error('Lỗi lấy đơn thuê:', error.code)

        return res.status(500).json({
            success: false,
            message: 'Không thể tải thông tin đơn thuê.'
        })
    }
}
// Lấy danh sách đơn thuê của tôi
export async function listMyRentals(req, res) {

    try {

        const rentals = await getMyRentals(
            req.user.id
        )

        return res.status(200).json({
            success: true,
            total: rentals.length,
            data: rentals
        })

    } catch (error) {

        console.error(
            'Lỗi lấy danh sách đơn thuê:',
            error.code
        )

        return res.status(500).json({
            success: false,
            message: 'Không thể tải danh sách đơn thuê.'
        })
    }
}
// Xử lý hủy đơn thuê
export async function cancelMyRental(req, res) {

    try {

        const { rentalCode } = req.params

        const success = await cancelRental(
            rentalCode,
            req.user.id
        )

        if (!success) {

            return res.status(409).json({
                success: false,
                message: 'Đơn thuê không tồn tại hoặc không còn đủ điều kiện hủy.'
            })
        }

        return res.status(200).json({
            success: true,
            message: 'Hủy đơn thuê thành công!'
        })

    } catch (error) {

        console.error('Lỗi hủy đơn thuê:', error.code)

        return res.status(500).json({
            success: false,
            message: 'Không thể hủy đơn thuê.'
        })
    }
}