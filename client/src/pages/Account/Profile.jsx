import { Link } from 'react-router'
import { useState, useEffect } from 'react'
import PersonalInfo from './PersonalInfo'
import LicenseInfo from './LicenseInfo'
import AccountSecurity from './AccountSecurity'
import { getMyRentalsApi } from '../../services/rentalApi'

export default function Profile({ renter, onSave }) {
// Danh sách đơn thuê
const [orders, setOrders] = useState([])

const [loading, setLoading] = useState(true)

const [error, setError] = useState('')

const [now, setNow] = useState(Date.now)

// Lấy lịch sử thuê từ database
useEffect(() => {

    let active = true

    async function loadRentals() {

        setLoading(true)
        setError('')

        try {

            const data = await getMyRentalsApi()

            if (active) {
                setOrders(data)
            }

        } catch (err) {

            if (active) {
                setError(err.message)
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

}, [renter.id])

// Cập nhật thời gian mỗi phút
useEffect(() => {

    const timer = setInterval(() => {
        setNow(Date.now())
    }, 60000)

    return () => clearInterval(timer)

}, [])

// Tìm các lượt thuê sắp tới
const upcoming = orders.filter(order =>

    order.status === 'pending' &&
    Date.parse(order.pickup + ':00+07:00') > now

).sort((a, b) =>

    a.pickup.localeCompare(b.pickup)

)

// Lấy lượt thuê gần nhất
const next = upcoming[0]
return (
    <main>

        <h1>Hồ sơ cá nhân</h1>

        <p>
            Thông tin liên hệ và giấy phép lái xe.
        </p>

        <div className="profile-grid">

            {/* CỘT TRÁI */}
            <div>

                <PersonalInfo
                    renter={renter}
                    onSave={onSave}
                />
                <LicenseInfo
                    renter={renter}
                    onSave={onSave}
                />

                <AccountSecurity />

            </div>

            {/* CỘT PHẢI */}
            <aside className="account-profile">

                <h2>Thông tin thuê xe</h2>

                <Link to="/luot-thue">
                    Xem tất cả lượt thuê →
                </Link>

                {loading ? (

                    <p>Đang tải thông tin thuê xe...</p>

                ) : error ? (

                    <p role="alert">{error}</p>

                ) : !next ? (

                    <>
                        <p>Chưa có lượt thuê sắp tới.</p>

                        <Link to="/#thue-xe">
                            Tìm xe ngay →
                        </Link>
                    </>

                ) : (

                    <>
                        <p>
                            {upcoming.length} lượt thuê sắp tới
                        </p>

                        {next.image && (
                            <img
                                src={next.image}
                                alt={next.vehicleName}
                            />
                        )}

                        <strong>
                            {next.vehicleName}
                        </strong>

                        <p>
                            {next.code} · {next.plate}
                        </p>

                        <p>
                            Nhận xe · {new Date(next.pickup)
                                .toLocaleString('vi-VN')}
                        </p>

                        <p>
                            Trả xe · {new Date(next.dropoff)
                                .toLocaleString('vi-VN')}
                        </p>

                        <strong>
                            {next.total.toLocaleString('vi-VN')} đ
                        </strong>

                        <Link to={`/luot-thue/${next.id}`}>
                            Chi tiết đơn {next.id} →
                        </Link>
                    </>

                )}

            </aside>

        </div>

    </main>
)
}