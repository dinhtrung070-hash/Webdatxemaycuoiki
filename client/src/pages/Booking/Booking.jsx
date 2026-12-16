import { Link, useSearchParams } from 'react-router'
import { listVehicles } from '../Staff/data'
import checkSearch from '../../utils/checkSearch'
import { useState, useEffect } from 'react'
import { IdCard, CalendarDays } from 'lucide-react'
import BookingSuccess from './BookingSuccess'
import {
    createRentalApi,
    getRentalDetailApi
} from '../../services/rentalApi'
import './Booking.css'

// Định dạng ngày giờ
function formatTime(value) {
    return new Date(value).toLocaleString('vi-VN', {
        timeStyle: 'short',
        dateStyle: 'medium'
    })
}
// Tải thông tin đơn thuê từ database
function RentalResult({ bookingId }) {

    const [order, setOrder] = useState(null)

    const [loading, setLoading] = useState(true)

    const [error, setError] = useState('')

    useEffect(() => {

        let active = true

        async function loadOrder() {

            try {

                const data = await getRentalDetailApi(
                    bookingId
                )

                if (active) {
                    setOrder(data)
                }

            } catch (err) {

                if (active) {
                    setError(
                        err instanceof TypeError
                            ? 'Không kết nối được máy chủ.'
                            : err.message
                    )
                }

            } finally {

                if (active) {
                    setLoading(false)
                }
            }
        }

        loadOrder()

        return () => {
            active = false
        }

    }, [bookingId])

    // Đang tải dữ liệu
    if (loading) {
        return (
            <main className="container booking">
                <p>Đang tải thông tin đơn thuê...</p>
            </main>
        )
    }

    // Không tải được dữ liệu
    if (error) {
        return (
            <main className="container booking">

                <h1>Không thể tải đơn thuê</h1>

                <p role="alert">{error}</p>

                <Link to="/luot-thue">
                    Quay lại lượt thuê của tôi
                </Link>

            </main>
        )
    }

    return (
        <BookingSuccess
            order={order}
            formatTime={formatTime}
        />
    )
}
export default function Booking({ renter }) {

    const [note, setNote] = useState('')
    const [params, setParams] = useSearchParams()
    const [confirmed, setConfirmed] = useState(false)
    const [saveError, setSaveError] = useState('')
    // Trạng thái gửi yêu cầu
    const [loading, setLoading] = useState(false)

    // Lấy mã đơn sau khi đặt thành công
    const bookingId = params.get('bookingId')

    if (bookingId) {

        return (
            <RentalResult
                key={bookingId}
                bookingId={bookingId}
            />
        )
    }

    // Lấy mã xe từ URL
    const code = params.get('code')

    // Tìm thông tin xe
    const vehicle = listVehicles().find(item => !item.maintenance && item.code === code)

    // Kiểm tra lịch thuê
    const { start, end, days, error } = checkSearch(params)

    // Đường dẫn quay lại trang chi tiết
    const schedule = new URLSearchParams(params)

    schedule.delete('code')

    const backTo = vehicle
        ? `/xe/${code}?${schedule}`
        : '/#thue-xe'

    // Xử lý dữ liệu không hợp lệ
    if (!vehicle || error) {
        return (
            <main className="container booking">

                <h1>Chưa thể đặt xe</h1>

                <p role="alert">
                    {!vehicle
                        ? 'Không tìm thấy xe.'
                        : error
                    }
                </p>

                <Link to={backTo}>
                    Chọn lại xe hoặc thời gian
                </Link>

            </main>
        )
    }

    // Tính tổng tiền
    const total = days * vehicle.dailyPrice
    // Xử lý xác nhận đặt thuê
    // Xử lý xác nhận đặt thuê
    // Xác nhận đặt thuê
async function handleSubmit(event) {

    event.preventDefault()

    if (!confirmed || loading) return

    const current = checkSearch(params)

    if (current.error) {
        setSaveError(current.error)
        return
    }

    setLoading(true)
    setSaveError('')

    try {

        const result = await createRentalApi({
            code,
            pickup: params.get('pickup'),
            dropoff: params.get('dropoff'),
            note: note.trim(),
            confirmed
        })

        // Chuyển sang trang đặt xe thành công
        setParams(
            { bookingId: result.rentalCode },
            { replace: true }
        )

    } catch (error) {

        setSaveError(
            error instanceof TypeError
                ? 'Không kết nối được máy chủ.'
                : error.message
        )

    } finally {

        setLoading(false)
    }
}
    return (
        <main className="container booking">

            <Link to={backTo}>
                ← Quay lại chi tiết xe
            </Link>

            <h1>Xác nhận thông tin thuê xe</h1>

            {/* Tiến trình đặt xe */}
            <ol
                className="booking-steps"
                aria-label="Tiến trình đặt xe"
            >
                <li>
                    <span>1</span>
                    Chọn xe
                </li>

                <li aria-current="step">
                    <span>2</span>
                    Thông tin thuê
                </li>

                <li>
                    <span>3</span>
                    Hoàn tất
                </li>

            </ol>

            <form
                className="booking-layout"
                onSubmit={handleSubmit}
            >

                {/* CỘT BÊN TRÁI */}
                <section className="booking-panel">

                    {/* Thông tin người thuê */}
                    <h2>Thông tin người thuê</h2>

                    <dl className="booking-pair">

                        <div>
                            <dt>Họ và tên</dt>
                            <dd>{renter.name}</dd>
                        </div>

                        <div>
                            <dt>Số điện thoại</dt>
                            <dd>{renter.phone}</dd>
                        </div>

                    </dl>

                    {/* Giấy phép lái xe */}
                    <div>

                        <p>Giấy phép lái xe</p>

                        <span className="booking-badge">

                            <IdCard size={18} aria-hidden="true" />

                            {renter.license}

                        </span>

                    </div>

                    {/* Thời gian thuê */}
                    <h2>Thời gian thuê</h2>

                    <dl className="booking-pair">

                        <div>
                            <dt>Nhận xe</dt>
                            <dd>{formatTime(start)}</dd>
                        </div>

                        <div>
                            <dt>Trả xe</dt>
                            <dd>{formatTime(end)}</dd>
                        </div>

                    </dl>

                    <div className="booking-row">

                        <span className="booking-badge">

                            <CalendarDays size={18} aria-hidden="true" />

                            {days} ngày

                        </span>

                        <Link to={backTo}>
                            Đổi thời gian →
                        </Link>

                    </div>

                    {/* Địa điểm nhận xe */}
                    <h2>Địa điểm nhận xe</h2>

                    <label className="booking-place">

                        <input
                            type="radio"
                            name="location"
                            value="rong-lang"
                            defaultChecked
                            required
                        />

                        <span>

                            <b>Cửa hàng Rong</b>

                            <br />

                            123 Đường Láng, Đống Đa, Hà Nội

                        </span>

                    </label>

                    {/* Ghi chú */}
                    <div className="booking-row">

                        <label htmlFor="booking-note">
                            Ghi chú (không bắt buộc)
                        </label>

                        <small>{note.length}/300</small>

                    </div>

                    <textarea
                        id="booking-note"
                        name="note"
                        rows={3}
                        maxLength={300}
                        placeholder="Ví dụ, mình sẽ đến nhận xe lúc 9 giờ."
                        value={note}
                        onChange={event => setNote(event.target.value)}
                    />

                </section>

                {/* CỘT BÊN PHẢI */}
                <aside className="booking-panel">

                    {/* Thông tin xe */}
                    <div className="booking-vehicle">

                        <img
                            src={vehicle.image}
                            alt={vehicle.name}
                        />

                        <div>

                            <h2>{vehicle.name}</h2>

                            <p>
                                {vehicle.code} · {vehicle.plate}
                            </p>

                        </div>

                    </div>

                    {/* Chi phí thuê */}
                    <h2>Chi phí dự kiến</h2>

                    <div className="booking-row">

                        <span>Đơn giá</span>

                        <b>
                            {vehicle.dailyPrice.toLocaleString('vi-VN')} đ/ngày
                        </b>

                    </div>

                    <div className="booking-row">

                        <span>Thời gian thuê</span>

                        <b>{days} ngày</b>

                    </div>

                    {/* Tổng cộng */}
                    <div className="booking-row booking-total">

                        <span>Tổng cộng</span>

                        <strong>
                            {total.toLocaleString('vi-VN')} đ
                        </strong>

                    </div>

                    <small>
                        Mỗi 24 giờ tính 1 ngày.
                        Phần lẻ tính thêm 1 ngày.
                    </small>

                    {/* Checkbox xác nhận */}
                    <label className="booking-check">

                        <input
                            type="checkbox"
                            checked={confirmed}
                            onChange={e => setConfirmed(e.target.checked)}
                            required
                        />

                        Tôi đã kiểm tra thời gian và thông tin thuê

                    </label>

                    {/* Thông báo lỗi */}
                    {saveError && (
                        <p role="alert">{saveError}</p>
                    )}

                    {/* Nút đặt thuê */}
                    <button
                        className="booking-submit"
                        type="submit"
                        disabled={!confirmed || loading}
                    >
                        {loading
                            ? 'Đang đặt xe...'
                            : 'Xác nhận đặt thuê'
                        }
                    </button>

                    <small>
                        Vui lòng kiểm tra thông tin trước khi đặt xe.
                    </small>
                </aside>

            </form>

        </main>
    )
}