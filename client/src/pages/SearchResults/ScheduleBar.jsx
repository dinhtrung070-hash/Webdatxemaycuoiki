import { useState } from 'react'
import { CalendarDays, Motorbike } from 'lucide-react'
import checkSearch from '../../utils/checkSearch'

export default function ScheduleBar({
    params,
    types,
    options,
    onUpdate
}) {
    const [message, setMessage] = useState('')

    const selected = types.length > 1
        ? 'keep'
        : (types[0] || '')

    function handleSubmit(event) {
        event.preventDefault()

        const data = new FormData(event.currentTarget)

        // Sao chép các bộ lọc hiện tại
        const next = new URLSearchParams(params)

        // Cập nhật thời gian thuê
        next.set('pickup', data.get('pickup'))
        next.set('dropoff', data.get('dropoff'))

        // Cập nhật loại xe
        const type = data.get('type')

        if (type !== 'keep') {
            if (type) {
                next.set('type', type)
            } else {
                next.delete('type')
            }
        }

        // Kiểm tra lịch thuê
        const { error } = checkSearch(next)

        if (error) {
            setMessage(error)
            return
        }

        setMessage('')
        onUpdate(next)
    }
        return (
        <form
            className="schedule-bar"
            onSubmit={handleSubmit}
            onChange={() => setMessage('')}
            noValidate
        >

            {/* Nhận xe */}
            <label>
                <CalendarDays size={21} />

                <span>Nhận xe</span>

                <input
                    type="datetime-local"
                    name="pickup"
                    defaultValue={params.get('pickup')}
                    required
                />
            </label>

            {/* Trả xe */}
            <label>
                <CalendarDays size={21} />

                <span>Trả xe</span>

                <input
                    type="datetime-local"
                    name="dropoff"
                    defaultValue={params.get('dropoff')}
                    required
                />
            </label>

            {/* Loại xe */}
            <label>
                <Motorbike size={22} />

                <span>Loại xe</span>

                <select
                    key={selected}
                    name="type"
                    defaultValue={selected}
                >

                    {types.length > 1 && (
                        <option value="keep">
                            Giữ {types.length} loại đã chọn
                        </option>
                    )}

                    <option value="">
                        Tất cả loại xe
                    </option>

                    {options.map(option => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}

                </select>
            </label>

            {/* Nút cập nhật */}
            <button type="submit">
                Cập nhật
            </button>

            {/* Thông báo lỗi */}
            {message && (
                <small role="alert">
                    {message}
                </small>
            )}

        </form>
    )
}
