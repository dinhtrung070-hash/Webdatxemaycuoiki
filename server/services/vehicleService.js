import pool from '../config/db.js'

// Lấy danh sách xe theo thời gian thuê
export async function getAllVehicles(pickup, dropoff) {

    let sql = `
        SELECT
            v.code,
            t.name,
            t.brand,
            t.type,
            t.cc,
            v.plate,
            t.daily_price AS dailyPrice,
            v.km,
            i.image_url AS image,
            t.description,
            EXISTS (
                SELECT 1 FROM rentals r
                WHERE r.vehicle_id = v.id
                AND r.status IN ('pending', 'active', 'completed')
                AND r.pickup_time <= UTC_TIMESTAMP() + INTERVAL 7 HOUR
                AND r.dropoff_time + INTERVAL 1 DAY > UTC_TIMESTAMP() + INTERVAL 7 HOUR
            ) AS busyNow

        FROM vehicles v

        JOIN vehicle_types t
            ON t.id = v.type_id

        JOIN vehicle_images i
            ON i.vehicle_id = v.id
            AND i.sort_order = 1

        WHERE v.status = 'ready'
    `

    const params = []

    // Cả lịch cũ và lịch mới đều cần 24 giờ sau giờ trả dự kiến.
    if (pickup && dropoff) {

        sql += `
            AND NOT EXISTS (
                SELECT 1
                FROM rentals r

                WHERE r.vehicle_id = v.id

                AND r.status IN ('pending', 'active', 'completed')
                AND r.pickup_time < DATE_ADD(CAST(? AS DATETIME), INTERVAL 1 DAY)
                AND r.dropoff_time + INTERVAL 1 DAY > ?
            )
        `

        params.push(dropoff, pickup)
    }

    sql += ` ORDER BY v.code`

    const [rows] = await pool.execute(sql, params)

    return rows
}
// Lấy lịch thuê 12 ngày của một chiếc xe
export async function getVehicleCalendar(code, start) {

    const sql = `
        WITH RECURSIVE days AS (

            SELECT
                CAST(? AS DATE) AS day_date,
                1 AS n

            UNION ALL

            SELECT
                day_date + INTERVAL 1 DAY,
                n + 1

            FROM days
            WHERE n < 12
        )

        SELECT
            DATE_FORMAT(d.day_date, '%Y-%m-%d') AS day,

            EXISTS (
                SELECT 1
                FROM rentals r

                WHERE r.vehicle_id = v.id

                AND r.status IN ('pending', 'active', 'completed')

                AND r.pickup_time <
                    d.day_date + INTERVAL 1 DAY

                AND r.dropoff_time + INTERVAL 1 DAY > d.day_date

            ) AS busy

        FROM days d

        CROSS JOIN vehicles v

        WHERE v.code = ?
        AND v.status = 'ready'

        ORDER BY d.day_date
    `

    const [rows] = await pool.execute(sql, [
        start,
        code
    ])

    return rows.map(row => ({
        day: row.day,
        busy: Boolean(row.busy)
    }))
}
