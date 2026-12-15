import loginImage from '../../assets/images/rong-login.jpg'
import { useState } from 'react'
import PasswordInput from '../../components/PasswordInput/PasswordInput'
import { Link } from 'react-router'
import './Login.css'

export default function Login() {
    const [message, setMessage] = useState('')
    const [errors, setErrors] = useState({})

function handleSubmit(event) {
    event.preventDefault()
// Lấy dữ liệu từ form
    const data = new FormData(event.currentTarget)

    const phone = data.get('phone').trim()
    const password = data.get('password')

    // Tạo object chứa lỗi
    const nextErrors = {}

    // Kiểm tra số điện thoại
    if (!phone) {
        nextErrors.phone = 'Vui lòng nhập số điện thoại.'
    } else if (!/^0\d{9}$/.test(phone)) {
        nextErrors.phone = 'Nhập 10 chữ số, bắt đầu bằng số 0.'
    }

    // Kiểm tra mật khẩu
    if (!password) {
        nextErrors.password = 'Vui lòng nhập mật khẩu.'
    }

    // Cập nhật lỗi lên giao diện
    setErrors(nextErrors)
    setMessage('')

    // Dừng xử lý nếu có lỗi
    if (nextErrors.phone || nextErrors.password) {
        return
    }

    // Sau này sẽ gọi API đăng nhập tại đây
    setMessage('Chưa kết nối máy chủ. Thông tin đăng nhập chưa được gửi.')
}
function handleChange(event) {
    const name = event.target.name

    setMessage('')

    if (errors[name]) {
        setErrors(prev => ({
            ...prev,
            [name]: ''
        }))
    }
}
    return (
        <main className="container login-page">

            {/* Hình ảnh bên trái */}
            <figure className="login-photo">

                <img
                    src={loginImage}
                    alt="Xe Air Blade trước cửa hàng Rong"
                    width="1214"
                    height="1295"
                />

                <figcaption>
                    Sẵn sàng cho chuyến đi tiếp theo.
                </figcaption>

            </figure>

            {/* Nội dung bên phải */}
            <section className="login-content">

                <h1>Chào mừng quay lại</h1>

                <p>
                    Đăng nhập để đặt xe và theo dõi lượt thuê của bạn.
                </p>

                {/* Form đăng nhập */}
                <form
                    className="login-form"
                    onSubmit={handleSubmit}
                    onChange={handleChange}
                    noValidate
                >

                    {/* Số điện thoại */}
                    <div>
                    <label>
                        Số điện thoại

                        <input
                            type="tel"
                            name="phone"
                            autoComplete="username"
                            placeholder="Nhập số điện thoại"
                            aria-invalid={!!errors.phone}
                            aria-describedby={errors.phone ? 'phone-error' : undefined}
                            required
                        />
                    </label>
                    {errors.phone && (
                        <small
                            id="phone-error"
                            className="login-error"
                            role="alert"    
                        >
                            {errors.phone}
                        </small>
                    )}
                    </div>

                    {/* Mật khẩu */}
                    <PasswordInput error={errors.password} />
{/* Ghi nhớ đăng nhập */}
<label className="login-remember">

    <input
        type="checkbox"
        name="remember"
    />

    Ghi nhớ đăng nhập

</label>

{/* Nút đăng nhập */}
<button
    type="submit"
    className="login-submit"
>
    Đăng nhập
</button>

{/* Chuyển sang đăng ký */}
<p className="login-register">
    Chưa có tài khoản?{' '}

    <Link to="/dang-ky">
        Đăng ký
    </Link>
</p>

{/* Thông báo */}
<small className="login-note" role="status">
    {message || 'Tài khoản khách hàng và nhân viên dùng chung trang đăng nhập.'}
</small>
                </form>

            </section>

        </main>
    )
}