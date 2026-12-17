import pool from '../config/db.js'

// Tính phụ phí trả xe muộn
function calculateLateFee(actualReturn, expectedReturn) {

    const actual = Date.parse(actualReturn + ':00+07:00')
    const expected = Date.parse(expectedReturn + ':00+07:00')

    // Tính số phút trả muộn
    const lateMinutes = (actual - expected) / 60000

    // Trả đúng giờ hoặc trước hạn
    if (lateMinutes <= 0) {
        return 0
    }

    // Làm tròn lên số giờ trả muộn
    const lateHours = Math.ceil(lateMinutes / 60)

    // Phụ phí 50.000 đồng mỗi giờ
    return lateHours * 50000
}

export async function staffOrders(db = pool) {
    const [rows] = await db.query(`
        SELECT r.rental_code id, v.code, v.plate, t.name vehicleName,
            u.full_name renterName, u.phone,
            CONCAT(u.license_class, ' · ****', RIGHT(u.license_number,4)) license,
            r.status, r.note, r.pickup_location location, r.daily_price dailyPrice,
            r.rental_days days,
r.total_amount baseTotal,
r.late_fee lateFee,
(r.total_amount + r.late_fee) total,
            DATE_FORMAT(r.pickup_time,'%Y-%m-%dT%H:%i') pickup,
            DATE_FORMAT(r.dropoff_time,'%Y-%m-%dT%H:%i') dropoff,
            DATE_FORMAT(r.created_at,'%Y-%m-%dT%H:%i:%s') createdAt,
            DATE_FORMAT(r.cancelled_at,'%Y-%m-%dT%H:%i:%s') cancelledAt,
            i.inspection_type kind, i.km, i.vehicle_condition conditionText,
            DATE_FORMAT(i.inspection_time,'%Y-%m-%dT%H:%i') atTime,
            s.full_name staff
        FROM rentals r JOIN vehicles v ON v.id=r.vehicle_id
        JOIN vehicle_types t ON t.id=v.type_id JOIN users u ON u.id=r.customer_id
        LEFT JOIN rental_inspections i ON i.rental_id=r.id
        LEFT JOIN users s ON s.id=i.staff_id ORDER BY r.id, i.id`)
    const orders = new Map()
    for (const { kind, km, conditionText, atTime, staff, ...row } of rows) {
        if (!orders.has(row.id)) orders.set(row.id, row)
        if (kind) orders.get(row.id)[kind === 'handover' ? 'out' : 'back'] = {
            km, condition: conditionText, at: atTime, staff, plate: row.plate
        }
    }
    return [...orders.values()]
}

function check(ok, message, status = 409) {
    if (!ok) throw Object.assign(new Error(message), { businessStatus: status })
}

export async function recordInspection(code, staffId, body = {}, db = pool) {
    const { kind, km, at, condition, maintenance, checked } = body ?? {}
    const start = kind === 'handover'
    check(start || kind === 'return', 'Sai loại biên bản.', 400)
    check(checked === true && typeof condition === 'string' && condition.trim() &&
        condition.length <= 500 && typeof maintenance === 'boolean' && !(start && maintenance),
        'Kiểm tra lại tình trạng xe và xác nhận.', 400)
    check(Number.isInteger(km) && km >= 0 && km <= 4294967295, 'Số km không hợp lệ.', 400)
    check(
        typeof at === 'string' &&
        /^[1-9]\d{3}-\d\d-\d\dT\d\d:\d\d$/.test(at) &&
        Number.isFinite(Date.parse(at + ':00Z')) &&
        new Date(at + ':00Z').toISOString().slice(0, 16) === at,
        'Ngày giờ nhập không hợp lệ.',
        400
    )
    const c = await db.getConnection()
    try {
        await c.beginTransaction()
        const one = async (sql, args) => (await c.execute(sql, args))[0][0]
        const ref = await one('SELECT vehicle_id FROM rentals WHERE rental_code=?', [code])
        check(ref, 'Không tìm thấy hợp đồng.', 404)
        // Khóa xe trước hợp đồng, cùng thứ tự với chức năng đặt xe.
        const bike = await one('SELECT * FROM vehicles WHERE id=? FOR UPDATE', [ref.vehicle_id])
        const r = await one(`
    SELECT
        id,
        status,
        daily_price AS dailyPrice,

        DATE_FORMAT(
            dropoff_time,
            '%Y-%m-%dT%H:%i'
        ) AS dropoff

    FROM rentals

    WHERE rental_code = ?
    AND vehicle_id = ?

    FOR UPDATE
`, [code, bike.id])
        check(r?.status === (start ? 'pending' : 'active'), 'Trạng thái đã đổi. Hãy tải lại.')
        check(km >= bike.km, 'Số km không được giảm.')
        if (start) {
            check(
                bike.status === 'ready',
                'Xe chưa sẵn sàng để bàn giao.'
            )
            const busy = await one("SELECT id FROM rentals WHERE vehicle_id=? AND status='active' LIMIT 1 FOR UPDATE", [bike.id])
            check(!busy, 'Xe đang được thuê.')
        } else {
            const out = await one("SELECT km, inspection_time <= ? validTime FROM rental_inspections WHERE rental_id=? AND inspection_type='handover' FOR UPDATE", [at, r.id])
            check(out?.validTime && km >= out.km, 'Kiểm tra lại giờ và số km khi bàn giao.')
        }
        await c.execute(`INSERT INTO rental_inspections
            (rental_id,staff_id,inspection_type,inspection_time,km,vehicle_condition,needs_maintenance)
            VALUES (?,?,?,?,?,?,?)`, [r.id, staffId, kind, at, km, condition.trim(), Number(maintenance)])
        const lateFee = start
            ? 0
            : calculateLateFee(at, r.dropoff)

        await c.execute(`
    UPDATE rentals
    SET status = ?,
        late_fee = ?
    WHERE id = ?
`, [
            start ? 'active' : 'completed',
            lateFee,
            r.id
        ])
        await c.execute('UPDATE vehicles SET km=?,status=?,note=IF(?, ?, note) WHERE id=?',
            [km, maintenance ? 'service' : 'ready', Number(maintenance), condition.trim().slice(0, 400), bike.id])
        await c.commit()
    } catch (err) {
        await c.rollback()
        throw err
    } finally { c.release() }
}
