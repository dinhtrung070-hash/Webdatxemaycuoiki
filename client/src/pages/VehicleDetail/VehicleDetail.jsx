import { Link, useParams, useSearchParams } from 'react-router'
import { listVehicles } from '../Staff/data'
import checkSearch from '../../utils/checkSearch'
import VehicleGallery from './VehicleGallery'
import { Cog, Motorbike, Gauge, Factory, Check, MapPin } from 'lucide-react'
import VehicleCalendar from './VehicleCalendar'
import './VehicleDetail.css'
import { useState, useEffect } from 'react'
import { fetchVehicles } from '../../services/vehicleApi'

export default function VehicleDetail({ account }) {
    const { code } = useParams()
    const [params, setParams] = useSearchParams()

    // Tìm xe theo mã
    const vehicle = listVehicles().find(item => !item.maintenance && item.code === code)

    // Kiểm tra lịch thuê
    const { days, error, start, end } = checkSearch(params)

    // Lấy thời gian nhận và trả xe
    const pickup = params.get('pickup')
    const dropoff = params.get('dropoff')

    // Kết quả kiểm tra lịch thuê
    const [availability, setAvailability] = useState(null)

    useEffect(() => {

        if (error || !vehicle) return

        let ignore = false

        async function checkAvailability() {

            try {

                const vehicles = await fetchVehicles(
                    pickup,
                    dropoff
                )

                // Kiểm tra xe có nằm trong danh sách xe trống
                const available = vehicles.some(
                    item => item.code === code
                )

                if (!ignore) {
                    setAvailability({
                        code,
                        pickup,
                        dropoff,
                        available,
                        message: ''
                    })
                }

            } catch (err) {

                if (!ignore) {
                    setAvailability({
                        code,
                        pickup,
                        dropoff,
                        available: false,
                        message: err.message
                    })
                }
            }
        }

        checkAvailability()

        return () => {
            ignore = true
        }

    }, [code, pickup, dropoff, error, Boolean(vehicle)])

    // Kiểm tra kết quả có khớp lịch hiện tại không
    const checking = !error && (
        !availability ||
        availability.code !== code ||
        availability.pickup !== pickup ||
        availability.dropoff !== dropoff
    )

    // Lỗi kết nối API
    const apiError = !error && !checking
        ? availability?.message
        : ''

    // Kiểm tra lịch thuê từ backend
    const busy = !error &&
        !checking &&
        !apiError &&
        !availability?.available

    // Đường dẫn quay lại
    const backTo = error
        ? '/#thue-xe'
        : '/xe?' + params.toString()

    // Không tìm thấy xe
    if (!vehicle) {
        return (
            <main className="container vehicle-detail">

                <h1>Không tìm thấy xe</h1>

                <Link to={backTo}>
                    Quay lại tìm xe
                </Link>

            </main>
        )
    }
    // Thay đổi ngày giờ thuê
    function changeTime(event) {
        const next = new URLSearchParams(params)

        next.set(event.target.name, event.target.value)

        setParams(next, { replace: true })
    }

    // Định dạng giá thuê
    const price = vehicle.dailyPrice.toLocaleString('vi-VN')
    // Dữ liệu chuyển sang bước đặt xe
    const bookingParams = new URLSearchParams({
        code: vehicle.code,
        pickup: params.get('pickup') || '',
        dropoff: params.get('dropoff') || ''
    })
    return (
        <main className="container vehicle-detail">

            {/* Quay lại */}
            <Link to={backTo}>
                ← Quay lại tìm xe
            </Link>

            <div className="detail-layout">

                {/* THÔNG TIN XE BÊN TRÁI */}
                <section className="detail-info">

                    <h1>{vehicle.name}</h1>

                    <p>
                        {vehicle.code} · {vehicle.plate}
                    </p>

                    {/*Thư viện ảnh xe */}
                    <VehicleGallery
                        key={vehicle.code}
                        vehicle={vehicle}
                    />

                    {/* Thông số kỹ thuật */}
                    <ul className="detail-specs">

                        <li><Cog size={19} aria-hidden="true" />
                            {vehicle.cc} cc</li>

                        <li><Motorbike size={19} aria-hidden="true" />
                            {vehicle.type}</li>

                        <li><Gauge size={19} aria-hidden="true" />
                            {vehicle.km.toLocaleString('vi-VN')} km
                        </li>

                        <li><Factory size={19} aria-hidden="true" />
                            {vehicle.brand}</li>

                    </ul>

                    {/* Thông tin và trang bị xe */}
                    <div className="detail-overview">

                        <div>
                            <h2>Thông tin xe</h2>
                            <p>{vehicle.description}</p>
                        </div>

                        <div>
                            <h2>Trang bị kèm theo</h2>

                            <ul className="detail-gear">

                                {[
                                    '2 mũ bảo hiểm',
                                    'Áo mưa',
                                    'Giá đỡ điện thoại'
                                ].map(item => (

                                    <li key={item}>
                                        <Check size={17} aria-hidden="true" />
                                        {item}
                                    </li>

                                ))}

                            </ul>
                        </div>

                    </div>

                    {/* Điều kiện thuê xe */}
                    <details className="rent-rules">

                        <summary>Điều kiện thuê</summary>

                        <p>
                            Mang theo giấy phép lái xe và mã đặt thuê
                            khi nhận xe.
                        </p>

                        <p>
                            Bạn có thể hủy trước giờ nhận nếu xe
                            chưa được bàn giao.
                        </p>

                    </details>

                </section>
                {/* KHUNG THUÊ XE BÊN PHẢI */}
                <aside className="rent-sidebar">

                    <div className="rent-box">

                        <h2>{price} đ / ngày</h2>

                        {/* Ngày nhận xe */}
                        <label>
                            Nhận xe

                            <input
                                type="datetime-local"
                                name="pickup"
                                value={params.get('pickup') || ''}
                                onChange={changeTime}
                            />
                        </label>

                        {/* Ngày trả xe */}
                        <label>
                            Trả xe

                            <input
                                type="datetime-local"
                                name="dropoff"
                                value={params.get('dropoff') || ''}
                                onChange={changeTime}
                            />
                        </label>

                        {/* Kiểm tra lịch và tính tiền */}
                        {error ? (
                            <p role="alert">{error}</p>
                        ) : (
                            <>
                                <p>
                                    {days} ngày × {price} đ
                                </p>

                                <div className="rent-total">

                                    <b>Tổng dự kiến</b>

                                    <strong>
                                        {(days * vehicle.dailyPrice)
                                            .toLocaleString('vi-VN')} đ
                                    </strong>

                                </div>
                            </>
                        )}

                        <small>
                            Mỗi 24 giờ tính 1 ngày.
                            Phần lẻ tính thêm 1 ngày.
                        </small>

                        {/* Đang kiểm tra lịch thuê */}
                        {checking && (
                            <p className="rent-checking">
                                Đang kiểm tra lịch thuê...
                            </p>
                        )}

                        {/* Lỗi kết nối */}
                        {apiError && (
                            <p role="alert" className="rent-error">
                                {apiError}
                            </p>
                        )}

                        {/* Xe còn trống */}
                        {!error && !checking && !apiError && !busy && (
                            <p className="rent-available">
                                ✓ Xe còn trống trong thời gian đã chọn
                            </p>
                        )}

                        {/* Thông báo trùng lịch */}
                        {busy && (
                            <p role="alert" className="rent-error">
                                Xe không còn trống trong thời gian này.
                                Hãy chọn lịch thuê khác.
                            </p>
                        )}

                        {/* Nút tiếp tục đặt xe */}
                        {error || busy || checking || apiError ? (

                            <button
                                className="rent-next"
                                type="button"
                                disabled
                            >
                                Tiếp tục đặt xe
                            </button>

                        ) : (

                            <Link
                                className="rent-next"
                                to={account
                                    ? '/xac-nhan-dat-thue?' + bookingParams
                                    : '/dang-nhap?' + bookingParams}
                            >
                                Tiếp tục đặt xe
                            </Link>

                        )}

                        <small className="rent-note">
                            {account
                                ? 'Kiểm tra thông tin trước khi xác nhận.'
                                : 'Đăng nhập để kiểm tra thông tin trước khi xác nhận.'}
                        </small>

                    </div>

                    {/* Địa điểm nhận xe */}
                    <section className="rent-box rent-location">

                        <h3>
                            <MapPin size={19} aria-hidden="true" />
                            Địa điểm nhận xe
                        </h3>

                        <p>
                            Cửa hàng Rong · 123 Đường Láng, Đống Đa, Hà Nội
                        </p>

                        <details>

                            <summary>Xem hướng dẫn nhận xe</summary>

                            <p>
                                Đưa mã đặt thuê và giấy phép lái xe cho nhân viên.
                                Cùng kiểm tra biển số, số km và tình trạng xe
                                trước khi nhận.
                            </p>

                        </details>

                    </section>

                </aside>

            </div>

            {/* Lịch trống của xe */}
            {!error && (
                <VehicleCalendar
                    key={`${code}-${pickup.slice(0, 10)}`}
                    code={code}
                    startDate={pickup.slice(0, 10)}
                    start={start}
                    end={end}
                />
            )}

        </main>
    )
}