import { useState } from 'react'
import './VehicleCard.css'

function VehicleCard({ vehicle, days }) {
    const [open, setOpen] = useState(false)

    return (
        <article className="vehicle-card">

            {/* Hình ảnh xe */}
            <img
                src={vehicle.image}
                alt={vehicle.name}
                loading="lazy"
            />

            {/* Thông tin xe */}
            <div className="vehicle-info">

                <h3>{vehicle.name}</h3>

                <p>
                    {vehicle.type} · {vehicle.cc} cc
                </p>

                <p>
                    {vehicle.code} · {vehicle.plate}
                </p>

                {/* Giá thuê và nút xem xe */}
                <div className="vehicle-price">

                    <strong>
                        {vehicle.dailyPrice.toLocaleString('vi-VN')} đ/ngày
                    </strong>

                    <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setOpen(!open)}
                    >
                        {open ? 'Thu gọn' : 'Xem xe'}
                    </button>

                </div>
                {/* Tổng tiền dự kiến */}
                {days && (
                    <p>
                        Tạm tính {days} ngày · {' '}
                        { (vehicle.dailyPrice * days).toLocaleString('vi-VN') } đ
                    </p>
                )}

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