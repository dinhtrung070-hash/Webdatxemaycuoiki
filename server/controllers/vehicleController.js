import {
    getAllVehicles,
    getVehicleCalendar
} from '../services/vehicleService.js'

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

// Lấy danh sách xe
export async function getVehicles(req, res) {

    try {

        const { pickup, dropoff } = req.query

        // Kiểm tra khi khách có nhập thời gian
        if (pickup !== undefined || dropoff !== undefined) {

            if (!isValidDateTime(pickup) ||
                !isValidDateTime(dropoff)) {

                return res.status(400).json({
                    success: false,
                    message: 'Ngày giờ nhận hoặc trả xe không hợp lệ.'
                })
            }

            // Giờ Việt Nam
            const start = new Date(pickup + ':00+07:00')
            const end = new Date(dropoff + ':00+07:00')

            if (start.getTime() <= Date.now()) {

                return res.status(400).json({
                    success: false,
                    message: 'Giờ nhận xe phải ở trong tương lai.'
                })
            }

            if (end <= start) {

                return res.status(400).json({
                    success: false,
                    message: 'Giờ trả xe phải sau giờ nhận xe.'
                })
            }
        }

        // Chuyển về định dạng DATETIME của MySQL
        const vehicles = await getAllVehicles(
            pickup?.replace('T', ' '),
            dropoff?.replace('T', ' ')
        )

        return res.status(200).json({
            success: true,
            total: vehicles.length,
            data: vehicles
        })

    } catch (error) {

        console.error(error)

        return res.status(500).json({
            success: false,
            message: 'Không thể lấy danh sách xe.'
        })
    }
}
// Lấy lịch trống của xe
export async function getCalendar(req, res) {

    try {

        const { code } = req.params
        const { start } = req.query

        // Kiểm tra mã xe
        if (!/^XE-\d{3,6}$/.test(code)) {

            return res.status(400).json({
                success: false,
                message: 'Mã xe không hợp lệ.'
            })
        }

        // Kiểm tra ngày bắt đầu
        if (
            typeof start !== 'string' ||
            !isValidDateTime(start + 'T00:00')
        ) {

            return res.status(400).json({
                success: false,
                message: 'Ngày bắt đầu không hợp lệ.'
            })
        }

        const calendar = await getVehicleCalendar(
            code,
            start
        )

        if (calendar.length === 0) {

            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy xe đang khai thác.'
            })
        }

        return res.status(200).json({
            success: true,
            data: calendar
        })

    } catch (error) {

        console.error(error)

        return res.status(500).json({
            success: false,
            message: 'Không thể tải lịch thuê xe.'
        })
    }
}