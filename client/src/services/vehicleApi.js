// Lấy danh sách xe từ backend
export async function fetchVehicles(pickup, dropoff) {

    let url = '/api/vehicles'

    // Nếu khách đã chọn thời gian thuê
    if (pickup && dropoff) {

        const params = new URLSearchParams({
            pickup,
            dropoff
        })

        url += '?' + params.toString()
    }

    const response = await fetch(url)

    const result = await response.json()

    if (!response.ok || !result.success) {
        throw new Error(
            result.message || 'Không thể tải danh sách xe.'
        )
    }

    if (!Array.isArray(result.data)) {
        throw new Error('Dữ liệu xe không hợp lệ.')
    }

    return result.data
}
// Lấy lịch trống 12 ngày của xe
export async function fetchVehicleCalendar(code, start) {

    const params = new URLSearchParams({
        start
    })

    const response = await fetch(
        `/api/vehicles/${encodeURIComponent(code)}/calendar?${params}`
    )

    const result = await response.json()

    if (!response.ok || !result.success) {
        throw new Error(
            result.message || 'Không thể tải lịch thuê xe.'
        )
    }

    if (!Array.isArray(result.data)) {
        throw new Error('Dữ liệu lịch thuê không hợp lệ.')
    }

    return result.data
}