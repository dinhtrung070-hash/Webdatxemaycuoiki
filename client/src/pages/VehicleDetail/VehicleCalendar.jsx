import { useState, useEffect } from 'react'
import { fetchVehicleCalendar } from '../../services/vehicleApi'

export default function VehicleCalendar({
    code,
    startDate,
    start,
    end
}) {

    const [calendar, setCalendar] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    // Lấy lịch thuê từ backend
    useEffect(() => {

        let ignore = false

        async function loadCalendar() {

            try {

                const data = await fetchVehicleCalendar(
                    code,
                    startDate
                )

                if (!ignore) {
                    setCalendar(data)
                }

            } catch (err) {

                if (!ignore) {
                    setError(err.message)
                }

            } finally {

                if (!ignore) {
                    setLoading(false)
                }
            }
        }

        loadCalendar()

        return () => {
            ignore = true
        }

    }, [code, startDate])

    // Đang tải dữ liệu
    if (loading) {
        return (
            <section className="vehicle-calendar">
                <h2>Lịch trống</h2>
                <p>Đang tải lịch thuê xe...</p>
            </section>
        )
    }

    // Lỗi kết nối
    if (error) {
        return (
            <section className="vehicle-calendar">
                <h2>Lịch trống</h2>
                <p role="alert">{error}</p>
            </section>
        )
    }

    return (
        <section className="vehicle-calendar">

            <h2>Lịch trống</h2>

            <p>
                Viền cam đánh dấu các ngày bạn chọn.
            </p>

            <ul>

                {calendar.map(item => {

                    // Ngày hiện tại
                    const day = new Date(
                        item.day + 'T00:00:00'
                    )

                    // Ngày tiếp theo
                    const next = new Date(day)

                    next.setDate(next.getDate() + 1)

                    // Kiểm tra lịch thuê từ MySQL
                    const busy = item.busy

                    // Kiểm tra ngày đang chọn
                    const selected =
                        day < end && next > start

                    return (
                        <li
                            key={item.day}
                            data-busy={busy}
                            data-selected={selected}
                        >

                            <span>
                                {day.toLocaleDateString(
                                    'vi-VN',
                                    { weekday: 'short' }
                                )}
                            </span>

                            <strong>
                                {day.getDate()}/
                                {day.getMonth() + 1}
                            </strong>

                            <small>
                                {busy ? 'Có đơn' : 'Trống'}
                            </small>

                        </li>
                    )
                })}

            </ul>

            <small>
                Ngày có đơn vẫn có thể thuê ngoài
                khung giờ đã đặt.
            </small>

        </section>
    )
}