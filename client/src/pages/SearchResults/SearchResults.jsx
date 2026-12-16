import { Link, useSearchParams } from 'react-router'
import checkSearch from '../../utils/checkSearch'

import VehicleCard from '../../components/VehicleCard/VehicleCard'
import ScheduleBar from './ScheduleBar'

import './SearchResults.css'
import { useState, useEffect } from 'react'
import { fetchVehicles } from '../../services/vehicleApi'

function formatTime(value) {
    return new Date(value).toLocaleString('vi-VN', {
        dateStyle: 'short',
        timeStyle: 'short'
    })
}
export default function SearchResults() {
    const [params, setParams] = useSearchParams()

    const { error, days, price } = checkSearch(params)
    // Lấy thời gian từ URL
    const pickup = params.get('pickup')
    const dropoff = params.get('dropoff')

    // Kết quả kiểm tra lịch từ backend
    const [availability, setAvailability] = useState(null)
    // Danh sách xe lấy trực tiếp từ MySQL
    const vehicles = availability?.vehicles ?? []

    // Danh sách kiểu xe
    const typeOptions = [
        ...new Set(vehicles.map(v => v.type))
    ]

    // Danh sách hãng xe
    const brandOptions = [
        ...new Set(vehicles.map(v => v.brand))
    ]

    useEffect(() => {

        if (error) return

        let ignore = false

        async function loadAvailableVehicles() {

            try {

                const data = await fetchVehicles(pickup, dropoff)

                if (!ignore) {
                    setAvailability({
                        pickup,
                        dropoff,
                        vehicles: data,
                        message: ''
                    })
                }

            } catch (err) {

                if (!ignore) {
                    setAvailability({
                        pickup,
                        dropoff,
                        vehicles: [],
                        message: err.message
                    })
                }
            }
        }

        loadAvailableVehicles()

        return () => {
            ignore = true
        }

    }, [pickup, dropoff, error])

    // Trường hợp lịch thuê không hợp lệ
    if (error) {
        return (
            <main className="container search-results">

                <h1>{error}</h1>

                <Link to="/#thue-xe">
                    Đổi lịch thuê
                </Link>

            </main>
        )
    }
    // Đang kiểm tra lịch thuê
    if (
        !availability ||
        availability.pickup !== pickup ||
        availability.dropoff !== dropoff
    ) {
        return (
            <main className="container search-results">
                <p>Đang tìm xe phù hợp...</p>
            </main>
        )
    }

    // Lỗi khi gọi API
    if (availability.message) {
        return (
            <main className="container search-results">

                <h2>Không thể tìm xe</h2>

                <p>{availability.message}</p>

                <Link to="/#thue-xe">
                    Quay lại tìm xe
                </Link>

            </main>
        )
    }

    // Các bộ lọc hiện tại
    const types = params.getAll('type')
        .filter(t => t !== 'Tất cả loại xe')

    const brands = params.getAll('brand')

    const sort = params.get('sort') || 'asc'

    function updateFilter(event) {
        const { name, value, checked, type } = event.target

        const next = new URLSearchParams(params)

        // Xử lý checkbox
        if (type === 'checkbox') {

            next.delete('type', 'Tất cả loại xe')

            if (checked) {
                next.append(name, value)
            } else {
                next.delete(name, value)
            }

        } else {
            // Xử lý dropdown
            next.set(name, value)
        }

        setParams(next, { replace: true })
    }

    function resetFilters() {
        const next = new URLSearchParams(params)

        next.delete('type')
        next.delete('brand')
        next.delete('price')

        setParams(next, { replace: true })
    }

    function renderOptions(name, options) {
        return options.map(option => (
            <label key={option}>

                <input
                    type="checkbox"
                    name={name}
                    value={option}
                    checked={params.getAll(name).includes(option)}
                    onChange={updateFilter}
                />

                {option}

            </label>
        ))
    }

    // Lọc danh sách xe
    const results = vehicles.filter(vehicle => {

        // Lọc theo kiểu xe
        if (types.length && !types.includes(vehicle.type)) {
            return false
        }

        // Lọc theo hãng xe
        if (brands.length && !brands.includes(vehicle.brand)) {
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
    // Sắp xếp theo giá thuê
    results.sort((a, b) => {
        if (sort === 'desc') {
            return b.dailyPrice - a.dailyPrice
        }

        return a.dailyPrice - b.dailyPrice
    })
    return (
        <main className="container search-results">

            <ScheduleBar
                key={params.get('pickup') + params.get('dropoff')}
                params={params}
                types={types}
                options={typeOptions}
                onUpdate={setParams}
            />

            <h1>Kết quả tìm xe</h1>

            {/* Thời gian thuê */}
            <p>
                {formatTime(params.get('pickup'))}
                {' – '}
                {formatTime(params.get('dropoff'))}
                {' · '}
                {days} ngày
            </p>

            {/* Bố cục kết quả */}
            <div className="results-layout">

                {/* SIDEBAR BÊN TRÁI */}
                <aside className="vehicle-filters">

                    {/* Tiêu đề bộ lọc */}
                    <div className="filter-heading">

                        <strong>Bộ lọc</strong>

                        <button
                            type="button"
                            onClick={resetFilters}
                        >
                            Đặt lại
                        </button>

                    </div>

                    {/* Kiểu xe */}
                    <fieldset>

                        <legend>Kiểu xe</legend>

                        {renderOptions('type', typeOptions)}

                    </fieldset>

                    {/* Giá thuê */}
                    <label className="filter-price">

                        Giá thuê / ngày

                        <select
                            name="price"
                            value={price || 'all'}
                            onChange={updateFilter}
                        >
                            <option value="all">
                                Tất cả mức giá
                            </option>

                            <option value="low">
                                Dưới 150.000 đ
                            </option>

                            <option value="mid">
                                150.000 – 200.000 đ
                            </option>

                            <option value="high">
                                Trên 200.000 đ
                            </option>

                        </select>

                    </label>

                    {/* Hãng xe */}
                    <fieldset>

                        <legend>Hãng xe</legend>

                        {renderOptions('brand', brandOptions)}
                    </fieldset>

                </aside>

                {/* DANH SÁCH XE BÊN PHẢI */}
                <section>

                    {/* Thanh công cụ */}
                    <div className="results-toolbar">

                        <h2 aria-live="polite">
                            {results.length} xe phù hợp
                        </h2>

                        <select
                            name="sort"
                            value={sort}
                            onChange={updateFilter}
                            aria-label="Sắp xếp theo giá"
                        >
                            <option value="asc">
                                Giá thấp đến cao
                            </option>

                            <option value="desc">
                                Giá cao đến thấp
                            </option>
                        </select>

                    </div>

                    {/* Không có kết quả */}
                    {results.length === 0 && (
                        <p>
                            Không có xe phù hợp.
                            Thử đổi bộ lọc hoặc nhấn Đặt lại.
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

                </section>

            </div>



        </main>
    )
}