import { useState, useRef, useEffect } from 'react'
import { Link, useParams } from 'react-router'
import {
    getMyRentalsApi,
    cancelRentalApi
} from '../../services/rentalApi'
import './MyRentals.css'

// Danh sách trạng thái đơn thuê
const labels = {
    all: 'Tất cả',
    pending: 'Chờ nhận xe',
    active: 'Đang thuê',
    completed: 'Hoàn thành',
    cancelled: 'Đã hủy'
}

// Định dạng thời gian
function formatTime(value) {
    return new Date(value).toLocaleString('vi-VN', {
        dateStyle: 'short',
        timeStyle: 'short'
    })
}
// Kiểm tra điều kiện hủy đơn
function canCancel(order) {

    return order.status === 'pending'
        && Date.now() < Date.parse(
            order.pickup + ':00+07:00'
        )
}
function RentalCard({ order, onCancel }) {
    const [open, setOpen] = useState(false)


    return (
        <details
            className="rental-card"
            onToggle={e => setOpen(e.currentTarget.open)}
        >

            <summary>

                {/* Hình ảnh xe */}
                <span>
                    {order.image && (
                        <img src={order.image} alt="" />
                    )}
                </span>

                {/* Thông tin xe */}
                <span>

                    <strong>{order.vehicleName}</strong>

                    {order.code} · {order.plate}

                    <small>
                        Mã thuê · {order.id}
                    </small>

                </span>

                {/* Thời gian thuê */}
                <span>

                    <span>
                        Nhận · {formatTime(order.pickup)}
                    </span>

                    <span>
                        Trả · {formatTime(order.dropoff)}
                    </span>

                </span>

                {/* Chi phí */}
                <span>

                    {order.days} ngày × {order.dailyPrice
                        .toLocaleString('vi-VN')} đ

                    <strong>
                        {order.total.toLocaleString('vi-VN')} đ
                    </strong>

                </span>

                {/* Trạng thái */}
                <span>

                    <b data-status={order.status}>
                        {labels[order.status]}
                    </b>

                    <span className="rental-toggle">
                        {open ? 'Thu gọn' : 'Xem nhanh'}
                    </span>

                </span>

            </summary>

            {/* Thông tin mở rộng */}
            <div className="rental-extra">

                <p>Người thuê · {order.renterName}</p>

                <p>
                    Nhận tại · {order.location === 'rong-lang'
                        ? 'Cửa hàng Rong'
                        : order.location
                    }
                </p>

                <p>
                    Ghi chú · {order.note || 'Không có'}
                </p>
                <div className="booking-row">

                    <Link to={`/luot-thue/${order.id}`}>
                        Xem chi tiết →
                    </Link>

                    <RentalActions
                        order={order}
                        onCancel={onCancel}
                    />

                </div>

            </div>

        </details>
    )
}

export default function MyRentals({ customerId }) {
    const { id } = useParams()

    // Trạng thái đang lọc
    const [status, setStatus] = useState('all')

    // Nội dung tìm kiếm
    const [keyword, setKeyword] = useState('')
    // Danh sách đơn thuê từ database
    const [orders, setOrders] = useState([])

    // Trạng thái tải dữ liệu
    const [loading, setLoading] = useState(true)

    // Lỗi kết nối
    const [loadError, setLoadError] = useState('')

    // Thông báo kết quả
    const [message, setMessage] = useState('')

    // Trạng thái đang hủy đơn
    const [cancelling, setCancelling] = useState(false)

    // Tải danh sách đơn thuê
    useEffect(() => {

        let active = true

        async function loadRentals() {

            setLoading(true)
            setLoadError('')

            try {

                const data = await getMyRentalsApi()

                if (active) {
                    setOrders(data)
                }

            } catch (error) {

                if (active) {
                    setLoadError(
                        error instanceof TypeError
                            ? 'Không kết nối được máy chủ.'
                            : error.message
                    )
                }

            } finally {

                if (active) {
                    setLoading(false)
                }
            }
        }

        loadRentals()

        return () => {
            active = false
        }

    }, [customerId])

    // Xử lý hủy đơn
    // Xử lý hủy đơn thuê
    async function handleCancel(id) {

        if (cancelling) return

        setCancelling(true)
        setMessage('Đang hủy đơn thuê...')

        try {

            // Gửi yêu cầu hủy
            await cancelRentalApi(id)

            // Cập nhật ngay giao diện
            setOrders(prev =>
                prev.map(order =>
                    order.id === id
                        ? {
                            ...order,
                            status: 'cancelled',
                            cancelledAt: new Date().toISOString()
                        }
                        : order
                )
            )

            setMessage(`Đã hủy lượt thuê ${id}.`)

            // Đồng bộ lại dữ liệu từ MySQL
            try {

                const updated = await getMyRentalsApi()

                setOrders(updated)

            } catch {

                setMessage(
                    'Đã hủy đơn. Hãy tải lại trang để đồng bộ dữ liệu.'
                )
            }

        } catch (error) {

            setMessage(
                error instanceof TypeError
                    ? 'Không kết nối được máy chủ.'
                    : error.message
            )

        } finally {

            setCancelling(false)
        }
    }

    // Đang tải dữ liệu
    if (loading) {

        return (
            <main className="container my-rentals">

                <h1>Lượt thuê của tôi</h1>

                <p>Đang tải lịch sử thuê xe...</p>

            </main>
        )
    }

    // Lỗi tải dữ liệu
    if (loadError) {

        return (
            <main className="container my-rentals">

                <h1>Lượt thuê của tôi</h1>

                <p role="alert">
                    {loadError}
                </p>

                <button
                    type="button"
                    className="booking-submit"
                    onClick={() => window.location.reload()}
                >
                    Thử lại
                </button>

            </main>
        )
    }
    // Hiển thị trang chi tiết lượt thuê
    if (id) {

        const order = orders.find(
            item => item.id === id
        )

        return (
            <RentalDetail
                order={order}
                onCancel={cancelling ? null : handleCancel}
                message={message}
            />
        )
    }
    // Chuẩn hóa từ khóa
    const query = keyword.trim().toLowerCase()

    // Tìm theo mã đơn, tên xe hoặc mã xe
    const matches = orders.filter(order =>

        `${order.id} ${order.vehicleName} ${order.code}`
            .toLowerCase()
            .includes(query)

    )

    // Lọc theo trạng thái
    function byStatus(key) {

        return matches.filter(order =>
            key === 'all' || order.status === key
        )

    }

    // Đơn tạo gần nhất hiển thị trước
    const results = byStatus(status)

    return (
        <main className="container my-rentals">

            <h1>Lượt thuê của tôi</h1>

            <p>
                Theo dõi và quản lý các lượt thuê xe của bạn.
            </p>

            {/* Bộ lọc và tìm kiếm */}
            <div className="rental-tools">

                {Object.entries(labels).map(([key, label]) => (

                    <button
                        key={key}
                        type="button"
                        aria-pressed={status === key}
                        onClick={() => setStatus(key)}
                    >
                        {label} ({byStatus(key).length})
                    </button>

                ))}

                <input
                    type="search"
                    aria-label="Tìm theo mã thuê, tên xe hoặc mã xe"
                    placeholder="Tìm theo mã thuê hoặc tên xe"
                    value={keyword}
                    onChange={e => setKeyword(e.target.value)}
                />

            </div>
            {/* Thông báo kết quả */}
            <p
                role="status"
                className="rental-notice"
            >
                {message}
            </p>

            {/* Chưa có đơn thuê */}
            {orders.length === 0 ? (

                <p>
                    Bạn chưa có lượt thuê nào.{' '}

                    <Link to="/#thue-xe">
                        Tìm xe →
                    </Link>
                </p>

            ) : results.length === 0 && (

                <p>Không có lượt thuê phù hợp.</p>

            )}

            {/* Danh sách đơn thuê */}
            {results.map(order => (

                <RentalCard
                    key={order.id}
                    order={order}
                    onCancel={cancelling ? null : handleCancel}
                />

            ))}

        </main>
    )
}

function RentalDetail({ order, onCancel, message }) {

    const back = (
        <Link to="/luot-thue">
            ← Lượt thuê của tôi
        </Link>
    )

    // Không tìm thấy đơn
    if (!order) {
        return (
            <main className="my-rentals">

                {back}

                <h1>Không tìm thấy lượt thuê</h1>

            </main>
        )
    }

    // Lấy thông tin xe

    // Các bước của một lượt thuê
    const steps = [
        'booked',
        'pending',
        'active',
        'completed'
    ]

    const current = steps.indexOf(order.status)

    return (
        <main className="my-rentals booking rental-view">

            {back}

            <h1>Chi tiết lượt thuê</h1>

            <div className="booking-row">

                <strong>
                    Mã lượt thuê · {order.id}
                </strong>

                <b className="booking-badge">
                    {labels[order.status]}
                </b>

            </div>

            {/* Thanh tiến trình */}
            {current >= 0 && (

                <ol className="rental-progress">

                    {steps.map((step, i) => (

                        <li
                            key={step}
                            data-reached={i <= current}
                            aria-current={
                                i === current ? 'step' : undefined
                            }
                        >
                            {step === 'booked'
                                ? 'Đã đặt'
                                : labels[step]
                            }
                        </li>

                    ))}

                </ol>

            )}

            {/* Thông báo */}
            <p className="rental-notice" role="status">
                {message}
            </p>

            <div className="booking-layout">

                {/* CỘT TRÁI */}
                <section className="booking-panel">

                    <h2>Thông tin xe</h2>

                    {order.image && (
                        <img
                            src={order.image}
                            alt={order.vehicleName}
                        />
                    )}

                    <strong>{order.vehicleName}</strong>

                    <p>
                        {order.code} · {order.plate}
                    </p>

                    <h2>Địa điểm nhận xe</h2>

                    <p>
                        {order.location === 'rong-lang'
                            ? 'Cửa hàng Rong · 123 Đường Láng, Đống Đa, Hà Nội'
                            : order.location
                        }
                    </p>

                </section>

                {/* CỘT PHẢI */}
                <section className="booking-panel">

                    <h2>Thông tin thuê</h2>

                    <p>Người thuê · {order.renterName}</p>

                    <p>Nhận xe · {formatTime(order.pickup)}</p>

                    <p>Trả xe · {formatTime(order.dropoff)}</p>

                    <p>Ghi chú · {order.note || 'Không có'}</p>

                    <h2>Chi phí thuê</h2>

                    <p>
                        {order.days} ngày × {order.dailyPrice
                            .toLocaleString('vi-VN')} đ
                    </p>

                    {Number(order.lateFee) > 0 && (
                        <p style={{ color: '#c2410c' }}>
                            Phụ phí trả muộn ·{' '}
                            {Number(order.lateFee).toLocaleString('vi-VN')} đ
                        </p>
                    )}

                    <strong className="booking-total">
                        {order.status === 'completed'
                            ? 'Tổng thanh toán'
                            : 'Tổng dự kiến'}
                        {' · '}
                        {Number(order.total).toLocaleString('vi-VN')} đ
                    </strong>

                    <RentalActions
                        order={order}
                        onCancel={onCancel}
                    />

                </section>

            </div>

        </main>
    )
}
function RentalActions({ order, onCancel }) {
    const dialog = useRef(null)

    return (
        <>

            {/* Kiểm tra có được phép hủy không */}
            {onCancel && canCancel(order) && (

                <>

                    {/* Nút mở hộp thoại */}
                    <button
                        type="button"
                        className="cancel-trigger"
                        onClick={() => dialog.current.showModal()}
                    >
                        Hủy lượt thuê
                    </button>

                    {/* Hộp thoại xác nhận */}
                    <dialog
                        ref={dialog}
                        className="cancel-dialog"
                        aria-labelledby={`cancel-${order.id}`}
                    >

                        <h2 id={`cancel-${order.id}`}>
                            Hủy lượt thuê này?
                        </h2>

                        <p>
                            {order.id} · {order.vehicleName}
                        </p>

                        <p>
                            {formatTime(order.pickup)}
                            {' → '}
                            {formatTime(order.dropoff)}
                        </p>

                        <p>
                            Sau khi hủy, người khác có thể đặt xe
                            trong khung giờ này.
                        </p>

                        <div className="cancel-actions">

                            {/* Giữ đơn */}
                            <button
                                type="button"
                                onClick={() => dialog.current.close()}
                            >
                                Giữ lượt thuê
                            </button>

                            {/* Xác nhận hủy */}
                            <button
                                type="button"
                                className="cancel-confirm"
                                onClick={() => {
                                    dialog.current.close()
                                    onCancel(order.id)
                                }}
                            >
                                Xác nhận hủy
                            </button>

                        </div>

                    </dialog>

                </>

            )}

            {/* Thời điểm hủy đơn */}
            {order.status === 'cancelled' && order.cancelledAt && (

                <p>
                    Đã hủy lúc {formatTime(order.cancelledAt)}
                </p>

            )}

        </>
    )
}