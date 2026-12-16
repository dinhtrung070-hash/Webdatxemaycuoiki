import pool from '../config/db.js'
import bcrypt from 'bcryptjs'

// Đăng ký tài khoản khách hàng
export async function registerUser(fullName, phone, password) {

    // Băm mật khẩu
    const passwordHash = await bcrypt.hash(password, 12)

    // Thêm tài khoản vào database
    const sql = `
        INSERT INTO users (
            full_name,
            phone,
            password_hash,
            role
        )
        VALUES (?, ?, ?, 'customer')
    `

    const [result] = await pool.execute(sql, [
        fullName,
        phone,
        passwordHash
    ])

    return {
        id: result.insertId,
        fullName,
        phone,
        role: 'customer'
    }
}
// Kiểm tra tài khoản và mật khẩu
export async function loginUser(phone, password) {

    const sql = `
        SELECT
            id,
            full_name AS fullName,
            phone,
            password_hash,
            role

        FROM users

        WHERE phone = ?

        LIMIT 1
    `

    const [rows] = await pool.execute(sql, [phone])

    // Không tìm thấy tài khoản
    if (rows.length === 0) {
        return null
    }

    const user = rows[0]

    // So sánh mật khẩu
    const validPassword = await bcrypt.compare(
        password,
        user.password_hash
    )

    if (!validPassword) {
        return null
    }

    // Trả về thông tin người dùng
    return getUserById(user.id)
}
// Lấy thông tin tài khoản hiện tại
export async function getUserById(id) {

    const sql = `
        SELECT
            id,
            full_name AS fullName,
            phone,
            role,
            RIGHT(license_number, 4) AS licenseLast4,
            license_class AS licenseClass,
            DATE_FORMAT(license_date, '%Y-%m-%d') AS licenseDate

        FROM users

        WHERE id = ?

        LIMIT 1
    `

    const [rows] = await pool.execute(sql, [id])

    return rows[0] || null
}
// Cập nhật thông tin cá nhân
export async function updateProfile(id, fullName, phone) {

    const sql = `
        UPDATE users
        SET
            full_name = ?,
            phone = COALESCE(?, phone)
        WHERE id = ?
    `

    await pool.execute(sql, [
        fullName,
        phone || null,
        id
    ])

    return getUserById(id)
}
export async function updateLicense(id, number, grade, issued) {
    await pool.execute(
        'UPDATE users SET license_number = COALESCE(?, license_number), ' +
        'license_class = ?, license_date = ? WHERE id = ?',
        [number || null, grade, issued, id]
    )

    return getUserById(id)
}
// Đổi mật khẩu
export async function changePassword(
    id,
    currentPassword,
    newPassword
) {

    // Lấy mật khẩu đã băm
    const [rows] = await pool.execute(
        'SELECT password_hash FROM users WHERE id = ?',
        [id]
    )

    if (rows.length === 0) {
        return false
    }

    const oldHash = rows[0].password_hash

    // Kiểm tra mật khẩu hiện tại
    const valid = await bcrypt.compare(
        currentPassword,
        oldHash
    )

    if (!valid) {
        return false
    }

    // Băm mật khẩu mới
    const newHash = await bcrypt.hash(newPassword, 12)

    // Cập nhật mật khẩu
    const [result] = await pool.execute(
        `UPDATE users
         SET password_hash = ?
         WHERE id = ?
         AND password_hash = ?`,
        [newHash, id, oldHash]
    )

    return result.affectedRows === 1
}