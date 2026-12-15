import { Link, useSearchParams } from 'react-router'
import checkSearch from '../../utils/checkSearch'
import vehicles from '../../data/vehicles.json'
import VehicleCard from '../../components/VehicleCard/VehicleCard'
import './SearchResults.css'

function formatTime(value) {
    return new Date(value).toLocaleString('vi-VN', {
        dateStyle: 'short',
        timeStyle: 'short'
    })
}
export default function SearchResults() {
    const [params] = useSearchParams()

    const { error, days, type, price } = checkSearch(params)

    // Trường hợp lịch thuê không hợp lệ
    if (error) {
        return (
            <main className="container search-results">

                <h1>{error}</h1>

                <Link to="/#thue-xe">
                    Chọn lại lịch thuê
                </Link>

            </main>
        )
    }

    // Lọc danh sách xe
    const results = vehicles.filter(vehicle => {

        // Lọc theo loại xe
        if (
            type &&
            type !== 'Tất cả loại xe' &&
            vehicle.type !== type
        ) {
            return false
        }

        // Lọc theo giá thuê
        const p = vehicle.dailyPrice

        if (price === 'low') {
            return p < 150000
        }

        if (price === 'mid') {
            return p >= 150000 && p <= 200000
        }

        if (price === 'high') {
            return p > 200000
        }

        return !price || price === 'all'
    })

    // Sắp xếp giá thấp đến cao
    results.sort((a, b) => a.dailyPrice - b.dailyPrice)

    return (
        <main className="container search-results">

            <Link to="/#thue-xe">
                Đổi lịch thuê
            </Link>

            <h1>Kết quả tìm xe</h1>

            {/* Thời gian thuê */}
            <p>
                {formatTime(params.get('pickup'))}
                {' – '}
                {formatTime(params.get('dropoff'))}
                {' · '}
                {days} ngày
            </p>

            {/* Số lượng kết quả */}
            <h2>{results.length} xe phù hợp</h2>

            {/* Không tìm thấy xe */}
            {results.length === 0 && (
                <p>
                    Thử chọn loại xe hoặc khoảng giá khác.
                </p>
            )}

            {/* Danh sách xe */}
            <div className="vehicle-grid">

                {results.map(vehicle => (
                    <VehicleCard
                        key={vehicle.code}
                        vehicle={vehicle}
                        days={days}
                    />
                ))}

            </div>

        </main>
    )
}