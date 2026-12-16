import {
    getStaffFleet,
    updateVehicleStatus,
    saveVehicleType,
    saveVehicle
} from '../services/staffService.js'

// Lấy dữ liệu đội xe
export async function getFleet(req, res) {

    try {

        const fleet = await getStaffFleet()

        return res.status(200).json({
            success: true,
            data: fleet
        })

    } catch (error) {

        console.error(
            'Lỗi lấy dữ liệu đội xe:',
            error.code
        )

        return res.status(500).json({
            success: false,
            message: 'Không thể tải dữ liệu đội xe.'
        })
    }
}
// Thay đổi trạng thái xe
export async function changeVehicleStatus(req, res) {

    try {

        const { code } = req.params
        const { status } = req.body ?? {}

        if (!['ready', 'service'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Trạng thái xe không hợp lệ.'
            })
        }

        const result = await updateVehicleStatus(
            code,
            status
        )

        if (result === 'not_found') {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy xe.'
            })
        }

        if (result === 'busy') {
            return res.status(409).json({
                success: false,
                message: 'Xe đang có lịch thuê, không thể bảo dưỡng.'
            })
        }

        return res.json({
            success: true,
            data: { code, status }
        })

    } catch (error) {

        console.error(error.code)

        return res.status(500).json({
            success: false,
            message: 'Không thể cập nhật trạng thái xe.'
        })
    }
}
// Thêm và chỉnh sửa loại xe
export async function saveType(req, res) {

    try {

        const {
            name,
            brand,
            type,
            cc,
            dailyPrice,
            description = ''
        } = req.body ?? {}

        const id = req.params.id

        if (id && !/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: 'ID loại xe không hợp lệ.'
            })
        }

        if (
            typeof name !== 'string' ||
            !name.trim() ||
            name.trim().length > 70
        ) {
            return res.status(400).json({
                success: false,
                message: 'Tên loại xe không hợp lệ.'
            })
        }

        if (
            typeof brand !== 'string' ||
            !brand.trim() ||
            brand.trim().length > 30
        ) {
            return res.status(400).json({
                success: false,
                message: 'Hãng xe không hợp lệ.'
            })
        }

        if (!['Xe số', 'Xe tay ga', 'Xe côn tay'].includes(type)) {
            return res.status(400).json({
                success: false,
                message: 'Kiểu xe không hợp lệ.'
            })
        }

        if (
            !Number.isInteger(cc) ||
            cc < 1 ||
            cc > 9999
        ) {
            return res.status(400).json({
                success: false,
                message: 'Dung tích động cơ không hợp lệ.'
            })
        }

        if (
            !Number.isInteger(dailyPrice) ||
            dailyPrice < 1 ||
            dailyPrice > 99999999
        ) {
            return res.status(400).json({
                success: false,
                message: 'Giá thuê không hợp lệ.'
            })
        }

        if (
            typeof description !== 'string' ||
            description.length > 500
        ) {
            return res.status(400).json({
                success: false,
                message: 'Mô tả không được vượt quá 500 ký tự.'
            })
        }

        const fleet = await saveVehicleType({
            id,
            name: name.trim(),
            brand: brand.trim(),
            type,
            cc,
            dailyPrice,
            description: description.trim()
        })

        return res.status(id ? 200 : 201).json({
            success: true,
            message: 'Lưu loại xe thành công!',
            data: fleet
        })

    } catch (error) {

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                success: false,
                message: 'Tên loại xe đã tồn tại.'
            })
        }

        console.error(error.code)

        return res.status(500).json({
            success: false,
            message: 'Không thể lưu loại xe.'
        })
    }
}
// Thêm và chỉnh sửa xe
export async function saveBike(req, res) {

    try {

        const {
            code,
            plate,
            typeId,
            km,
            status,
            note = '',
            photos
        } = req.body ?? {}

        const editingCode = req.params.code

        function invalid(message) {
            return res.status(400).json({
                success: false,
                message
            })
        }

        if (
            typeof code !== 'string' ||
            !/^XE-\d{3,6}$/.test(code)
        ) {
            return invalid('Mã xe không hợp lệ.')
        }

        if (editingCode && editingCode !== code) {
            return invalid('Không được thay đổi mã xe.')
        }

        if (
            typeof plate !== 'string' ||
            !plate.trim() ||
            plate.trim().length > 18
        ) {
            return invalid('Biển số không hợp lệ.')
        }

        if (
            !Number.isInteger(typeId) ||
            typeId <= 0
        ) {
            return invalid('Loại xe không hợp lệ.')
        }

        if (
            !Number.isInteger(km) ||
            km < 0 ||
            km > 4294967295
        ) {
            return invalid('Số km không hợp lệ.')
        }

        if (!['ready', 'service'].includes(status)) {
            return invalid('Trạng thái không hợp lệ.')
        }

        if (
            typeof note !== 'string' ||
            note.length > 400
        ) {
            return invalid('Ghi chú tối đa 400 ký tự.')
        }

        if (
            !Array.isArray(photos) ||
            photos.length < 1 ||
            photos.length > 5 ||
            photos.some(p => typeof p !== 'string')
        ) {
            return invalid('Mỗi xe cần từ 1 đến 5 ảnh.')
        }

        const fleet = await saveVehicle({
            code,
            plate: plate.trim().toUpperCase(),
            typeId,
            km,
            status,
            note: note.trim(),
            photos
        }, editingCode)

        return res.status(editingCode ? 200 : 201).json({
            success: true,
            message: 'Lưu thông tin xe thành công!',
            data: fleet
        })

    } catch (error) {

        const messages = {
            NOT_FOUND: 'Không tìm thấy xe.',
            INVALID_KM: 'Số km không được giảm.',
            INVALID_IMAGE: 'Ảnh không hợp lệ hoặc vượt quá 500 KB.',
            VEHICLE_BUSY: 'Xe đang có hợp đồng, không thể thay đổi thông tin này.',
            ER_DUP_ENTRY: 'Mã xe hoặc biển số đã tồn tại.',
            ER_NO_REFERENCED_ROW_2: 'Loại xe không tồn tại.'
        }

        const message = messages[error.code] ||
            messages[error.message]

        if (message) {

            return res.status(
                error.message === 'NOT_FOUND' ? 404 : 409
            ).json({
                success: false,
                message
            })
        }

        console.error(error.code || error.message)

        return res.status(500).json({
            success: false,
            message: 'Không thể lưu thông tin xe.'
        })
    }
}