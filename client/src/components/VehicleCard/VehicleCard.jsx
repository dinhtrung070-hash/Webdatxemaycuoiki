import { useState } from 'react'
import './VehicleCard.css'
import { Link, useLocation } from 'react-router'

function VehicleCard({ vehicle, days }) {
    const [open, setOpen] = useState(false)
    const isResult = days > 0

    const { search } = useLocation()

    return (
        <article
            className={isResult
                ? 'vehicle-card result-card'
                : 'vehicle-card'
            }
        >

            {/* Hình ảnh xe */}
            <img
                src={vehicle.image}
                alt={vehicle.name}
                loading="lazy"
            />

            {/* Thông tin xe */}
            <div className="vehicle-info">

                {/* Tên xe */}
                <h3>{vehicle.name}</h3>

                {/* Thông số xe */}
                <p>
                    {vehicle.type} · {vehicle.cc} cc
                    {isResult && ` · ${vehicle.code}`}
                </p>

                {/* Mã xe và biển số trên trang chủ */}
                {!isResult && (
                    <p>
                        {vehicle.code} · {vehicle.plate}
                    </p>
                )}

                {/* Giá thuê */}
                <div className="vehicle-price">

                    <div>

                        <strong>
                            {vehicle.dailyPrice.toLocaleString('vi-VN')} đ/ngày
                        </strong>

                        {/* Tổng tiền thuê */}
                        {isResult && (
                            <p>
                                {(vehicle.dailyPrice * days).toLocaleString('vi-VN')} đ
                                {' / '}
                                {days} ngày
                            </p>
                        )}

                    </div>

                    {/* Biển số trên trang kết quả */}
                    {isResult && (
                        <div className="vehicle-plate">

                            <span>Biển số</span>

                            <b>{vehicle.plate}</b>

                        </div>
                    )}

                    {/* Nút xem chi tiết */}
                    {isResult ? (

                        <Link
                            className="card-action"
                            to={`/xe/${vehicle.code}${search}`}
                        >
                            Xem chi tiết
                        </Link>

                    ) : (

                        <button
                            className="card-action"
                            type="button"
                            aria-expanded={open}
                            onClick={() => setOpen(prev => !prev)}
                        >
                            {open ? 'Thu gọn' : 'Xem xe'}
                        </button>

                    )}

                </div>
                {/* Thông tin mở rộng */}
                {open && (
                    <div className="vehicle-extra">

                        <p>{vehicle.description}</p>

                        <p>
                            Đã đi {vehicle.km.toLocaleString('vi-VN')} km
                        </p>

                    </div>
                )}

            </div>

        </article>
    )
}

export default VehicleCard