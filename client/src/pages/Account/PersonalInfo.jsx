import { useState } from 'react'
import { updateProfileApi } from '../../services/authApi'
export default function PersonalInfo({ renter, onSave }) {

    // Dữ liệu đang chỉnh sửa
    const [name, setName] = useState(renter.name)

    const [phone, setPhone] = useState('')

    // Thông báo
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)
    // Hủy thay đổi
    function cancel() {

        setName(renter.name)

        setPhone('')

        setMessage('')
    }

    // Lưu thay đổi
    async function submit(event) {

        event.preventDefault()

        if (loading) return

        const fullName = name.trim().replace(/\s+/g, ' ')
        const number = phone.trim()

        if (!fullName) {
            return setMessage('Vui lòng nhập họ và tên.')
        }

        if (number && !/^0\d{9}$/.test(number)) {
            return setMessage(
                'Nhập 10 chữ số, bắt đầu bằng số 0.'
            )
        }

        setLoading(true)
        setMessage('')

        try {

            const user = await updateProfileApi({
                fullName,
                phone: number
            })

            // Tạo chữ viết tắt cho avatar
            const initials = user.fullName
                .split(/\s+/)
                .slice(-2)
                .map(word => word[0])
                .join('')
                .toUpperCase()

            // Cập nhật giao diện
            onSave({
                name: user.fullName,
                initials,
                phone: user.phone.slice(0, 3)
                    + ' ••• •• '
                    + user.phone.slice(-2)
            })

            setName(user.fullName)
            setPhone('')

            setMessage('Cập nhật hồ sơ thành công!')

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
    return (
        <form
            className="account-profile profile-form"
            onSubmit={submit}
            onChange={() => setMessage('')}
        >

            <h2>Thông tin cá nhân</h2>

            <div className="profile-person">

                {/* Avatar */}
                <span className="account-avatar">
                    {renter.initials}
                </span>

                <div className="profile-fields">

                    {/* Họ tên */}
                    <label className="register-field">

                        Họ và tên

                        <input
                            value={name}
                            maxLength={60}
                            onChange={e =>
                                setName(e.target.value)
                            }
                        />

                    </label>

                    {/* Số điện thoại */}
                    <label className="register-field">

                        Số điện thoại · {renter.phone}

                        <input
                            type="tel"
                            value={phone}
                            autoComplete="off"
                            placeholder="Để trống để giữ số cũ"
                            onChange={e =>
                                setPhone(e.target.value)
                            }
                        />

                    </label>

                </div>

            </div>

            {/* Thông báo */}
            <p role="status">
                {message}
            </p>

            {/* Nút thao tác */}
            <div className="profile-actions">

                <button
                    type="button"
                    onClick={cancel}
                >
                    Hủy thay đổi
                </button>

                <button
                    className="booking-submit"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? 'Đang lưu...' : 'Lưu thay đổi'}
                </button>

            </div>

        </form>
    )
}