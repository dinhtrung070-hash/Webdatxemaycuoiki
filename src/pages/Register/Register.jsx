import { Link } from 'react-router'
import registerImage from '../../assets/images/rong-register.jpg'
import PasswordInput from '../../components/PasswordInput/PasswordInput'
import { useState } from 'react'
import './Register.css'

function validateRegister(form) {
    const data = new FormData(form)

    const fullName = data.get('fullName').trim()
    const phone = data.get('phone').trim()
    const password = data.get('password')
    const confirmPassword = data.get('confirmPassword')

    const errors = {}

    // Kiểm tra họ tên
    if (!fullName) {
        errors.fullName = 'Vui lòng nhập họ và tên.'
    }

    // Kiểm tra số điện thoại
    if (!phone) {
        errors.phone = 'Vui lòng nhập số điện thoại.'
    } else if (!/^0\d{9}$/.test(phone)) {
        errors.phone = 'Nhập 10 chữ số, bắt đầu bằng số 0.'
    }

    // Kiểm tra mật khẩu
    if (!password.trim()) {
        errors.password = 'Vui lòng nhập mật khẩu.'
    } else if (password.length < 8) {
        errors.password = 'Mật khẩu phải có ít nhất 8 ký tự.'
    }

    // Kiểm tra mật khẩu nhập lại
    if (!confirmPassword) {
        errors.confirmPassword = 'Vui lòng nhập lại mật khẩu.'
    } else if (confirmPassword !== password) {
        errors.confirmPassword = 'Hai mật khẩu chưa khớp.'
    }

    // Kiểm tra điều khoản
    if (!data.has('terms')) {
        errors.terms = 'Bạn cần đồng ý với điều khoản sử dụng.'
    }

    return errors
}

export default function Register() {
    const [errors, setErrors] = useState(null)

function handleSubmit(event) {
    event.preventDefault()

    setErrors(validateRegister(event.currentTarget))
}

function handleChange(event) {
    if (errors !== null) {
        setErrors(validateRegister(event.currentTarget))
    }
}

const isValid =
    errors !== null && Object.keys(errors).length === 0
    return (
        <main className="container register-page">

            <div className="register-card">

                {/* Hình ảnh bên trái */}
                <figure className="register-photo">

                    <img
                        src={registerImage}
                        alt="Xe Vision trước cửa hàng Rong"
                    />

                    <figcaption>
                        Bắt đầu<br />
                        hành trình<br />
                        của bạn.
                    </figcaption>

                </figure>

                {/* Nội dung bên phải */}
                <section className="register-content">

                    <h1>Tạo tài khoản</h1>

                    <p>
                        Lưu thông tin của bạn để đặt thuê thuận tiện hơn.
                    </p>

                    {/* Form đăng ký */}
                    <form
                        className="register-form"
                        onSubmit={handleSubmit}
                        onChange={handleChange}
                        noValidate
                    >

                        {/* Họ và tên */}
<div className="register-field">

    <label htmlFor="fullName">
        Họ và tên
    </label>

    <input
        id="fullName"
        type="text"
        name="fullName"
        autoComplete="name"
        placeholder="Nhập họ và tên"
        aria-invalid={!!errors?.fullName}
        aria-describedby={errors?.fullName ? 'name-error' : undefined}
        required
    />

    {errors?.fullName && (
        <small id="name-error" role="alert">
            {errors.fullName}
        </small>
    )}

</div>
                        {/* Số điện thoại */}
<div className="register-field">

    <label htmlFor="phone">
        Số điện thoại
    </label>

    <input
        id="phone"
        type="tel"
        name="phone"
        autoComplete="tel"
        placeholder="Nhập số điện thoại"
        aria-invalid={!!errors?.phone}
        aria-describedby={errors?.phone ? 'phone-error' : undefined}
        required
    />

    {errors?.phone && (
        <small id="phone-error" role="alert">
            {errors.phone}
        </small>
    )}

</div>
{/* Mật khẩu */}
<PasswordInput
    autoComplete="new-password"
    minLength={8}
    hint="Tối thiểu 8 ký tự"
    error={errors?.password}
/>

{/* Nhập lại mật khẩu */}
<PasswordInput
    name="confirmPassword"
    label="Nhập lại mật khẩu"
    placeholder="Nhập lại mật khẩu"
    autoComplete="new-password"
    hint="Bạn có thể bổ sung giấy phép lái xe trong hồ sơ."
    error={errors?.confirmPassword}
/>
{/* Điều khoản sử dụng */}
<div>

    <label className="register-terms">

        <input
            type="checkbox"
            name="terms"
            aria-invalid={!!errors?.terms}
            aria-describedby={errors?.terms ? 'terms-error' : undefined}
            required
        />

        <span>
            Tôi đồng ý với <strong>Điều khoản sử dụng</strong>
        </span>

    </label>

    {errors?.terms && (
        <small id="terms-error" role="alert">
            {errors.terms}
        </small>
    )}

</div>

{/* Nút đăng ký */}
<button
    type="submit"
    className="register-submit"
>
    Tạo tài khoản
</button>

{/* Thông báo */}
{isValid && (
    <small role="status">
        Dữ liệu hợp lệ. Chưa kết nối máy chủ nên tài khoản chưa được tạo.
    </small>
)}
                    </form>

                    {/* Chuyển sang đăng nhập */}
                    <p className="register-login">
                        Đã có tài khoản?{' '}
                        <Link to="/dang-nhap">Đăng nhập</Link>
                    </p>

                </section>

            </div>

        </main>
    )
}