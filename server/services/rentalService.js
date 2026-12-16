import pool from '../config/db.js'
import { randomBytes } from 'node:crypto'

// Tạo mã đơn thuê
function generateRentalCode() {

    const random = randomBytes(6)
        .toString('hex')
        .toUpperCase()

    return `R-${random}`
}
// Tạo đơn thuê xe
export async function createRental(
    customerId,
    code,
    pickup,
    dropoff,
    note
) {

    // Lấy một kết nối riêng
    const connection = await pool.getConnection()

    try {

        // Bắt đầu transaction
        await connection.beginTransaction()

        // Tìm và khóa xe
        const [vehicles] = await connection.execute(
            `
            SELECT
                v.id,
                v.code,
                v.status,
                t.daily_price AS dailyPrice

            FROM vehicles v

            JOIN vehicle_types t
                ON t.id = v.type_id

            WHERE v.code = ?

            FOR UPDATE OF v
            `,
            [code]
        )

        // Không tìm thấy xe
        if (vehicles.length === 0) {

            await connection.rollback()

            return {
                success: false,
                status: 404,
                message: 'Không tìm thấy xe.'
            }
        }

        const vehicle = vehicles[0]

        // Kiểm tra trạng thái xe
        if (vehicle.status !== 'ready') {

            await connection.rollback()

            return {
                success: false,
                status: 409,
                message: 'Xe hiện không thể cho thuê.'
            }
        }

        // Kiểm tra trùng lịch thuê
        const [conflicts] = await connection.execute(
            `
            SELECT id

            FROM rentals

            WHERE vehicle_id = ?

            AND status IN ('pending', 'active', 'completed')
            AND pickup_time < DATE_ADD(CAST(? AS DATETIME), INTERVAL 1 DAY)
            AND dropoff_time + INTERVAL 1 DAY > ?

            LIMIT 1

            FOR UPDATE
            `,
            [
                vehicle.id,
                dropoff,
                pickup
            ]
        )

        if (conflicts.length > 0) {

            await connection.rollback()

            return {
                success: false,
                status: 409,
                message: 'Xe không còn khả dụng trong thời gian đã chọn. Vui lòng chọn thời gian khác.'
            }
        }

        // Tính thời gian thuê theo giờ Việt Nam
        const start = new Date(pickup + ':00+07:00')

        const end = new Date(dropoff + ':00+07:00')

        // Tính số ngày thuê
        const days = Math.ceil(
            (end - start) / (24 * 60 * 60 * 1000)
        )

        // Tính tổng tiền
        const total = days * vehicle.dailyPrice

        // Tạo mã đơn
        const rentalCode = generateRentalCode()

        // Thêm đơn thuê vào database
        const [result] = await connection.execute(
            `
            INSERT INTO rentals (
                rental_code,
                customer_id,
                vehicle_id,
                pickup_time,
                dropoff_time,
                pickup_location,
                note,
                daily_price,
                rental_days,
                total_amount,
                status
            )

            VALUES (
                ?, ?, ?, ?, ?, ?,
                ?, ?, ?, ?, 'pending'
            )
            `,
            [
                rentalCode,
                customerId,
                vehicle.id,
                pickup,
                dropoff,
                'Cửa hàng Rong',
                note || null,
                vehicle.dailyPrice,
                days,
                total
            ]
        )

        // Xác nhận lưu dữ liệu
        await connection.commit()

        return {
            success: true,
            data: {
                id: result.insertId,
                rentalCode,
                code,
                pickup,
                dropoff,
                dailyPrice: vehicle.dailyPrice,
                days,
                total,
                status: 'pending'
            }
        }

    } catch (error) {

        // Hoàn tác nếu xảy ra lỗi
        await connection.rollback()

        throw error

    } finally {

        // Trả kết nối về pool
        connection.release()
    }
}
// Lấy chi tiết đơn thuê
export async function getRentalByCode(
    rentalCode,
    customerId
) {

    const sql = `
        SELECT
            r.rental_code AS id,

            u.full_name AS renterName,

            v.code,
            v.plate,

            t.name AS vehicleName,

            i.image_url AS image,

            DATE_FORMAT(
                r.pickup_time,
                '%Y-%m-%dT%H:%i'
            ) AS pickup,

            DATE_FORMAT(
                r.dropoff_time,
                '%Y-%m-%dT%H:%i'
            ) AS dropoff,

            r.pickup_location AS location,
            r.note,
            r.daily_price AS dailyPrice,
            r.rental_days AS days,
            r.total_amount AS baseTotal,
r.late_fee AS lateFee,
(r.total_amount + r.late_fee) AS total,
            r.status

        FROM rentals r

        JOIN users u
            ON u.id = r.customer_id

        JOIN vehicles v
            ON v.id = r.vehicle_id

        JOIN vehicle_types t
            ON t.id = v.type_id

        LEFT JOIN vehicle_images i
            ON i.vehicle_id = v.id
            AND i.sort_order = 1

        WHERE r.rental_code = ?
        AND r.customer_id = ?

        LIMIT 1
    `

    const [rows] = await pool.execute(sql, [
        rentalCode,
        customerId
    ])

    return rows[0] || null
}
// Lấy danh sách đơn thuê của khách hàng
export async function getMyRentals(customerId) {

    const sql = `
        SELECT
            r.rental_code AS id,

            u.full_name AS renterName,

            v.code,
            v.plate,

            t.name AS vehicleName,

            i.image_url AS image,

            DATE_FORMAT(
                r.pickup_time,
                '%Y-%m-%dT%H:%i'
            ) AS pickup,

            DATE_FORMAT(
                r.dropoff_time,
                '%Y-%m-%dT%H:%i'
            ) AS dropoff,

            r.pickup_location AS location,

            r.note,
            r.daily_price AS dailyPrice,
            r.rental_days AS days,
            r.total_amount AS baseTotal,
r.late_fee AS lateFee,
(r.total_amount + r.late_fee) AS total,
            r.status,

            r.created_at AS createdAt,
            r.cancelled_at AS cancelledAt

        FROM rentals r

        JOIN users u
            ON u.id = r.customer_id

        JOIN vehicles v
            ON v.id = r.vehicle_id

        JOIN vehicle_types t
            ON t.id = v.type_id

        LEFT JOIN vehicle_images i
            ON i.vehicle_id = v.id
            AND i.sort_order = 1

        WHERE r.customer_id = ?

        ORDER BY r.created_at DESC, r.id DESC
    `

    const [rows] = await pool.execute(sql, [
        customerId
    ])

    return rows
}
// Hủy đơn thuê xe
export async function cancelRental(rentalCode, customerId) {

    const sql = `
        UPDATE rentals

        SET
            status = 'cancelled',
            cancelled_at = UTC_TIMESTAMP() + INTERVAL 7 HOUR

        WHERE rental_code = ?

        AND customer_id = ?

        AND status = 'pending'

        AND pickup_time > UTC_TIMESTAMP() + INTERVAL 7 HOUR
    `

    const [result] = await pool.execute(sql, [
        rentalCode,
        customerId
    ])

    return result.affectedRows === 1
}
