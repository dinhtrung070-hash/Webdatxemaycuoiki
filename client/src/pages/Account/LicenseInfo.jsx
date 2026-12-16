import { useState } from 'react'
import { updateLicenseApi, licenseFields } from '../../services/authApi'
export default function LicenseInfo({ renter, onSave }) {

    // Thông tin đã lưu
    const saved = {
        number: '',
        grade: renter.licenseClass ?? 'A1',
        issued: renter.licenseDate ?? ''
    }

    // Dữ liệu đang chỉnh sửa
    const [form, setForm] = useState(saved)

    // Ẩn hiện số giấy phép
    const [show, setShow] = useState(false)

    // Thông báo
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    // Xử lý thay đổi dữ liệu
    function change(e) {

        const { name, value } = e.target

        setForm({
            ...form,
            [name]: value
        })

        setMessage('')
    }

    // Hủy thay đổi
    function cancel() {

        setForm(saved)

        setShow(false)

        setMessage('')
    }

    // Lưu thông tin
    async function submit(e) {
        e.preventDefault()
        if (loading) return

        const number = form.number.trim()

        if (number && !/^\d{12}$/.test(number)) {
            return setMessage('Số giấy phép cần đủ 12 chữ số.')
        }

        if (!form.issued) {
            return setMessage('Vui lòng chọn ngày cấp.')
        }

        setLoading(true)
        setMessage('')

        try {
            const user = await updateLicenseApi({ ...form, number })
            onSave(licenseFields(user))

            setForm({
                number: '',
                grade: user.licenseClass,
                issued: user.licenseDate
            })
            setShow(false)
            setMessage('Đã cập nhật giấy phép lái xe.')
        } catch (error) {
            setMessage(error instanceof TypeError
                ? 'Không kết nối được máy chủ.'
                : error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <form
            className="account-profile profile-form"
            onSubmit={submit}
        >

            <h2>Giấy phép lái xe</h2>

            <p>{renter.license}</p>

            <div className="license-grid">

                {/* Số giấy phép */}
                <div className="register-field">

                    <label htmlFor="license-number">
                        Số giấy phép mới
                    </label>

                    <div className="license-input">

                        <input
                            id="license-number"
                            name="number"
                            type={show ? 'text' : 'password'}
                            inputMode="numeric"
                            autoComplete="off"
                            value={form.number}
                            onChange={change}
                        />

                        <button
                            type="button"
                            disabled={!form.number}
                            onClick={() => setShow(!show)}
                        >
                            {show ? 'Ẩn số' : 'Hiện số'}
                        </button>

                    </div>

                </div>

                {/* Hạng giấy phép */}
                <label className="register-field">

                    Hạng giấy phép

                    <select
                        name="grade"
                        value={form.grade}
                        onChange={change}
                    >
                        <option>A1</option>
                        <option>A2</option>
                        <option>A</option>
                    </select>

                </label>

                {/* Ngày cấp */}
                <label className="register-field">

                    Ngày cấp

                    <input
                        type="date"
                        name="issued"
                        value={form.issued}
                        onChange={change}
                    />

                </label>

            </div>

            <small>
                Để trống số mới nếu muốn giữ số cũ.
            </small>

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
                    type="submit"
                    className="booking-submit"
                    disabled={loading}
                >
                    {loading ? 'Đang lưu...' : 'Lưu giấy phép'}
                </button>

            </div>

        </form>
    )
}