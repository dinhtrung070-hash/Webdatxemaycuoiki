import loginImage from '../../assets/images/rong-login.jpg'
import { useState } from 'react'
import PasswordInput from '../../components/PasswordInput/PasswordInput'
import {
    Link,
    useNavigate,
    useLocation
} from 'react-router'
import { loginAccount } from '../../services/authApi'
import './Login.css'

export default function Login({ onLogin }) {
    const navigate = useNavigate() 
    const [loading, setLoading] = useState(false) 

    const location = useLocation() 

    const [message, setMessage] = useState( 
        location.state?.message || ''
    )
    const [errors, setErrors] = useState({})

    async function handleSubmit(event) { //hàm kiểm tra lỗi đăng nhập
        event.preventDefault()
        if (loading) return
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
        setLoading(true)
        try {
            const user = await loginAccount({
                phone,
                password,
                remember: data.has('remember')
            })

            onLogin(user)

            // Chỉ trở lại các trang có sẵn của Rong.
            const hasBike = new URLSearchParams(location.search).has('code')
            const back = location.state?.from
            const target = ['/ho-so', '/luot-thue'].includes(back) ? back : '/'
            const customerPage = hasBike
                ? '/xac-nhan-dat-thue' + location.search
                : target

            navigate(user.role === 'staff' ? '/nhan-vien' : customerPage, {
                replace: true
            })
        } catch (err) {
            setMessage(err instanceof TypeError
                ? 'Không kết nối được máy chủ. Hãy thử lại.'
                : err.message)
        } finally {
            setLoading(false)
        }
    }
    function handleChange(event) { //hàm tự động xóa lỗi khi người dùng nhập lại 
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
                                defaultValue={location.state?.phone || ''}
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
                        disabled={loading}
                    >
                        {loading ? 'Đang đăng nhập…' : 'Đăng nhập'}
                    </button>

                    {/* Chuyển sang đăng ký */}
                    <p className="login-register">
                        Chưa có tài khoản?{' '}

                        <Link to={'/dang-ky' + location.search}>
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