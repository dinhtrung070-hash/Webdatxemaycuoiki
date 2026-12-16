import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { CircleCheck, Copy } from 'lucide-react'
import './BookingSuccess.css'

export default function BookingSuccess({ order, formatTime }) {

    const [message, setMessage] = useState('')
    const [open, setOpen] = useState(false)

    // Cuộn lên đầu trang khi đặt xe thành công
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [order?.id])

    // Không tìm thấy đơn thuê
    if (!order) {
        return (
            <main className="container booking">

                <h1>Không tìm thấy đơn thuê</h1>

                <Link to="/#thue-xe">
                    Quay lại tìm xe
                </Link>

            </main>
        )
    }
    // Trường hợp đơn đã bị hủy
    if (order?.status === 'cancelled') {

        return (
            <main className="container booking">

                <h1>
                    Lượt thuê {order.id} đã hủy
                </h1>

                <Link to="/luot-thue">
                    Quay lại lượt thuê của tôi
                </Link>

            </main>
        )
    }


    const pickup = formatTime(order.pickup)

    const atStore = order.location === 'Cửa hàng Rong'

    // Sao chép mã đặt thuê
    async function copyCode() {

        try {
            await navigator.clipboard.writeText(order.id)

            setMessage('Đã sao chép mã đặt thuê.')

        } catch {
            setMessage(
                'Hãy chọn mã đặt thuê và sao chép thủ công.'
            )
        }
    }

    return (
        <main className="container booking receipt">

            {/* Thông báo thành công */}
            <CircleCheck
                size={56}
                color="var(--color-secondary)"
                aria-hidden="true"
            />

            <h1>Đặt xe thành công</h1>

            <p>
                Đơn thuê của bạn đã được ghi nhận.
            </p>

            {/* Khung thông tin đơn thuê */}
            <section className="booking-panel">

                <div className="booking-row">

                    <div className="receipt-code">

                        Mã đặt thuê

                        <b>{order.id}</b>

                        <button
                            type="button"
                            onClick={copyCode}
                            aria-label="Sao chép mã đặt thuê"
                        >
                            <Copy size={19} />
                        </button>

                    </div>

                    <span className="booking-badge">
                        Chờ nhận xe
                    </span>

                </div>

                <small role="status">{message}</small>

                {/* Thông tin xe */}
                <div className="receipt-bike">

                    {order.image && (
                        <img
                            src={order.image}
                            alt={order.vehicleName}
                        />
                    )}

                    <div>

                        <h2>{order.vehicleName}</h2>

                        <p>
                            {order.code} · {order.plate}
                        </p>

                        <dl className="booking-pair">

                            <div>
                                <dt>Nhận xe</dt>
                                <dd>{pickup}</dd>
                            </div>

                            <div>
                                <dt>Trả xe</dt>
                                <dd>{formatTime(order.dropoff)}</dd>
                            </div>

                            <div>
                                <dt>Địa điểm nhận</dt>
                                <dd>
                                    {atStore
                                        ? 'Cửa hàng Rong'
                                        : order.location
                                    }
                                </dd>
                            </div>

                            <div>
                                <dt>Người thuê</dt>
                                <dd>{order.renterName}</dd>
                            </div>

                        </dl>

                    </div>

                </div>

                {/* Chi phí thuê */}
                <div className="booking-row booking-total">

                    <span>
                        {order.days} ngày × {order.dailyPrice
                            .toLocaleString('vi-VN')} đ
                    </span>

                    <strong>
                        Tổng dự kiến · {order.total
                            .toLocaleString('vi-VN')} đ
                    </strong>

                </div>

                {/* Nhắc nhở */}
                <p className="receipt-tip">
                    Khi nhận xe, hãy mang theo giấy phép lái xe
                    và mã đặt thuê.
                </p>

                {/* Thông tin mở rộng */}
                {open && (
                    <div>

                        {atStore && (
                            <p>123 Đường Láng, Đống Đa, Hà Nội</p>
                        )}

                        <p>
                            <b>Ghi chú</b> · {order.note || 'Không có'}
                        </p>

                    </div>
                )}

            </section>

            {/* Các nút thao tác */}
            <div className="receipt-actions">

                <button
                    type="button"
                    className="booking-submit"
                    aria-expanded={open}
                    onClick={() => setOpen(!open)}
                >
                    {open ? 'Thu gọn' : 'Xem chi tiết lượt thuê'}
                </button>

                <Link to="/#thue-xe">
                    Tiếp tục tìm xe
                </Link>

            </div>

            <small>
                Bạn có thể hủy đơn trước {pickup}.
            </small>

        </main>
    )
}