import { useState } from 'react'
import { changePasswordApi } from '../../services/authApi'
import {
    LockKeyhole,
    ChevronRight
} from 'lucide-react'

import PasswordInput from '../../components/PasswordInput/PasswordInput'


// Kiểm tra dữ liệu form
function validate(form) {

    const data = new FormData(form)

    const current = data.get('currentPassword')
    const next = data.get('newPassword')
    const confirm = data.get('confirmPassword')

    const errors = {}

    // Kiểm tra mật khẩu hiện tại
    if (!current.trim()) {
        errors.current = 'Nhập mật khẩu hiện tại.'
    }

    // Kiểm tra mật khẩu mới
    if (!next.trim() || next.length < 8) {

        errors.next = 'Mật khẩu mới cần ít nhất 8 ký tự.'

    } else if (next === current) {

        errors.next =
            'Mật khẩu mới đang trùng mật khẩu hiện tại.'

    }

    // Kiểm tra mật khẩu nhập lại
    if (!confirm) {

        errors.confirm = 'Nhập lại mật khẩu mới.'

    } else if (confirm !== next) {

        errors.confirm = 'Hai mật khẩu mới chưa khớp.'

    }

    return errors
}

export default function AccountSecurity() {

    const [mode, setMode] = useState('closed')

    const [errors, setErrors] = useState(null)
    const [loading, setLoading] = useState(false)

    const [message, setMessage] = useState('')

    const open = mode === 'editing'

    // Mở hoặc đóng form
    function toggle() {

        if (loading) return

        setErrors(null)
        setMessage('')

        setMode(open ? 'closed' : 'editing')
    }

    // Xử lý khi nhấn nút kiểm tra
    // Xử lý đổi mật khẩu
    async function submit(e) {

        e.preventDefault()

        if (loading) return

        const form = e.currentTarget

        const result = validate(form)

        setErrors(result)
        setMessage('')

        if (Object.keys(result).length > 0) {
            return
        }

        const data = new FormData(form)

        setLoading(true)

        try {

            await changePasswordApi({
                currentPassword: data.get('currentPassword'),
                newPassword: data.get('newPassword'),
                confirmPassword: data.get('confirmPassword')
            })

            form.reset()

            setErrors(null)

            setMode('closed')

            setMessage('Đổi mật khẩu thành công!')

        } catch (error) {

            setMessage(
                error instanceof TypeError
                    ? 'Không kết nối được máy chủ.'
                    : error.message
            )

        } finally {

            setLoading(false)
        }
    }

    // Kiểm tra lại khi người dùng sửa dữ liệu
    function change(e) {

        if (errors) {
            setErrors(validate(e.currentTarget))
        }
    }

    return (
        <section className="account-profile account-security">

            <h2>Bảo mật tài khoản</h2>

            {/* Nút mở form */}
            <button
                type="button"
                className="security-toggle"
                aria-expanded={open}
                onClick={toggle}
            >

                <LockKeyhole
                    size={19}
                    aria-hidden="true"
                />

                Đổi mật khẩu

                <ChevronRight
                    size={19}
                    aria-hidden="true"
                />

            </button>

            {/* Form đổi mật khẩu */}
            {open && (

                <form
                    className="register-form"
                    noValidate
                    onSubmit={submit}
                    onChange={change}
                >


                    {/* Mật khẩu hiện tại */}
                    <PasswordInput
                        name="currentPassword"
                        label="Mật khẩu hiện tại"
                        placeholder="Nhập mật khẩu hiện tại"
                        error={errors?.current}
                    />

                    {/* Mật khẩu mới */}
                    <PasswordInput
                        name="newPassword"
                        label="Mật khẩu mới"
                        placeholder="Nhập mật khẩu mới"
                        autoComplete="new-password"
                        minLength={8}
                        hint="Tối thiểu 8 ký tự"
                        error={errors?.next}
                    />

                    {/* Xác nhận mật khẩu */}
                    <PasswordInput
                        name="confirmPassword"
                        label="Nhập lại mật khẩu mới"
                        placeholder="Nhập lại mật khẩu mới"
                        autoComplete="new-password"
                        error={errors?.confirm}
                    />

                    {/* Nút thao tác */}
                    <div className="profile-actions">

                        <button
                            type="button"
                            onClick={toggle}
                        >
                            Hủy
                        </button>

                        <button
                            type="submit"
                            className="booking-submit"
                            disabled={loading}
                        >
                            {loading ? 'Đang cập nhật...' : 'Đổi mật khẩu'}
                        </button>

                    </div>

                </form>

            )}

            {/* Thông báo */}
            {message && (
                <p role="status">
                    {message}
                </p>
            )}

        </section>
    )
}