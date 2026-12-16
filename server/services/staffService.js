import pool from '../config/db.js'
import {
    saveVehicleImage,
    removeVehicleImage
} from './imageService.js'
// Lấy toàn bộ đội xe và loại xe
export async function getStaffFleet() {

    // Danh sách loại xe
    const [types] = await pool.execute(`
        SELECT
            CAST(id AS CHAR) AS id,
            name,
            brand,
            type,
            cc,
            daily_price AS dailyPrice,
            description

        FROM vehicle_types

        ORDER BY id
    `)

    // Danh sách xe
    const [vehicles] = await pool.execute(`
        SELECT
            id,
            code,
            plate,
            CAST(type_id AS CHAR) AS typeId,
            km,
            status,
            note

        FROM vehicles

        ORDER BY code
    `)

    // Danh sách hình ảnh
    const [images] = await pool.execute(`
        SELECT
            vehicle_id,
            image_url

        FROM vehicle_images

        ORDER BY vehicle_id, sort_order
    `)

    // Ghép ảnh vào từng xe
    const bikes = vehicles.map(vehicle => ({

        id: vehicle.id,

        code: vehicle.code,

        plate: vehicle.plate,

        typeId: vehicle.typeId,

        km: vehicle.km,

        maintenance: vehicle.status === 'service',

        note: vehicle.note || '',

        photos: images
            .filter(image =>
                image.vehicle_id === vehicle.id
            )
            .map(image => image.image_url)

    }))

    return {
        types,
        bikes
    }
}
// Cập nhật trạng thái xe
export async function updateVehicleStatus(code, status) {

    const connection = await pool.getConnection()

    try {

        await connection.beginTransaction()

        const [vehicles] = await connection.execute(
            `SELECT id FROM vehicles
             WHERE code = ?
             FOR UPDATE`,
            [code]
        )

        if (!vehicles.length) {
            await connection.rollback()
            return 'not_found'
        }

        const vehicleId = vehicles[0].id

        if (status === 'service') {

            const [rentals] = await connection.execute(
                `SELECT id FROM rentals
                 WHERE vehicle_id = ?
                 AND status IN ('pending', 'active')
                 LIMIT 1
                 FOR UPDATE`,
                [vehicleId]
            )

            if (rentals.length) {
                await connection.rollback()
                return 'busy'
            }
        }

        await connection.execute(
            `UPDATE vehicles
             SET status = ?
             WHERE id = ?`,
            [status, vehicleId]
        )

        await connection.commit()

        return 'success'

    } catch (error) {

        await connection.rollback()

        throw error

    } finally {

        connection.release()
    }
}
// Thêm hoặc cập nhật loại xe
export async function saveVehicleType(data) {

    const {
        id,
        name,
        brand,
        type,
        cc,
        dailyPrice,
        description
    } = data

    if (id) {

        await pool.execute(
            `
            UPDATE vehicle_types
            SET
                name = ?,
                brand = ?,
                type = ?,
                cc = ?,
                daily_price = ?,
                description = ?
            WHERE id = ?
            `,
            [
                name,
                brand,
                type,
                cc,
                dailyPrice,
                description,
                id
            ]
        )

    } else {

        await pool.execute(
            `
            INSERT INTO vehicle_types (
                name,
                brand,
                type,
                cc,
                daily_price,
                description
            )
            VALUES (?, ?, ?, ?, ?, ?)
            `,
            [
                name,
                brand,
                type,
                cc,
                dailyPrice,
                description
            ]
        )
    }

    return getStaffFleet()
}
// Thêm và chỉnh sửa xe
export async function saveVehicle(data, editingCode) {

    const {
        code,
        plate,
        typeId,
        km,
        status,
        note,
        photos
    } = data

    const connection = await pool.getConnection()

    const newImages = []

    let committed = false

    try {

        // Xử lý ảnh mới
        const images = []

        for (const photo of photos) {

            if (photo.startsWith('data:')) {

                const url = await saveVehicleImage(photo)

                newImages.push(url)

                images.push(url)

            } else {

                images.push(photo)
            }
        }

        await connection.beginTransaction()

        let vehicleId

        if (editingCode) {

            // Khóa xe cần chỉnh sửa
            const [rows] = await connection.execute(
                `SELECT id, km, plate, type_id
                 FROM vehicles
                 WHERE code = ?
                 FOR UPDATE`,
                [editingCode]
            )

            if (!rows.length) {
                throw new Error('NOT_FOUND')
            }

            const old = rows[0]

            vehicleId = old.id

            if (km < old.km) {
                throw new Error('INVALID_KM')
            }

            // Kiểm tra hợp đồng hiện tại
            const [rentals] = await connection.execute(
                `SELECT status
                 FROM rentals
                 WHERE vehicle_id = ?
                 AND status IN ('pending', 'active')
                 FOR UPDATE`,
                [vehicleId]
            )

            if (
                rentals.length &&
                (
                    status === 'service' ||
                    plate !== old.plate ||
                    typeId !== old.type_id
                )
            ) {
                throw new Error('VEHICLE_BUSY')
            }

            if (
                rentals.some(r => r.status === 'active') &&
                km !== old.km
            ) {
                throw new Error('VEHICLE_BUSY')
            }

            // Kiểm tra ảnh cũ thuộc đúng xe
            const [oldImages] = await connection.execute(
                `SELECT image_url
                 FROM vehicle_images
                 WHERE vehicle_id = ?`,
                [vehicleId]
            )

            const allowed = new Set([
                ...oldImages.map(i => i.image_url),
                ...newImages
            ])

            if (images.some(url => !allowed.has(url))) {
                throw new Error('INVALID_IMAGE')
            }

            await connection.execute(
                `UPDATE vehicles
                 SET plate = ?,
                     type_id = ?,
                     km = ?,
                     status = ?,
                     note = ?
                 WHERE id = ?`,
                [
                    plate,
                    typeId,
                    km,
                    status,
                    note,
                    vehicleId
                ]
            )

            // Cập nhật lại danh sách ảnh
            await connection.execute(
                `DELETE FROM vehicle_images
                 WHERE vehicle_id = ?`,
                [vehicleId]
            )

        } else {

            if (images.some(url => !newImages.includes(url))) {
                throw new Error('INVALID_IMAGE')
            }

            // Thêm xe mới
            const [result] = await connection.execute(
                `INSERT INTO vehicles (
                    code,
                    plate,
                    type_id,
                    km,
                    status,
                    note
                )
                VALUES (?, ?, ?, ?, ?, ?)`,
                [
                    code,
                    plate,
                    typeId,
                    km,
                    status,
                    note
                ]
            )

            vehicleId = result.insertId
        }

        // Lưu ảnh theo thứ tự
        for (let i = 0; i < images.length; i++) {

            await connection.execute(
                `INSERT INTO vehicle_images (
                    vehicle_id,
                    image_url,
                    sort_order
                )
                VALUES (?, ?, ?)`,
                [
                    vehicleId,
                    images[i],
                    i + 1
                ]
            )
        }

        await connection.commit()

        committed = true

    } catch (error) {

        await connection.rollback()

        if (!committed) {
            await Promise.all(
                newImages.map(removeVehicleImage)
            )
        }

        throw error

    } finally {

        connection.release()
    }

    return getStaffFleet()
}