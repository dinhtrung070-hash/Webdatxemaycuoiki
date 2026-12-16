// Gửi yêu cầu đến API thuê xe
async function requestRental(path, options = {}) {

    const response = await fetch('/api/rentals' + path, {
        credentials: 'include',
        cache: 'no-store',
        ...options
    })

    const result = await response.json()

    if (!response.ok || !result.success) {

        throw new Error(
            result.message || 'Yêu cầu thuê xe thất bại.'
        )
    }

    return result.data
}

// Tạo đơn thuê xe
export function createRentalApi(data) {

    return requestRental('', {
        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify(data)
    })
}
// Lấy chi tiết đơn thuê
export function getRentalDetailApi(rentalCode) {

    return requestRental(
        '/' + encodeURIComponent(rentalCode)
    )
}
// Lấy danh sách đơn thuê của tôi
export function getMyRentalsApi() {

    return requestRental('')
}
// Hủy đơn thuê
export function cancelRentalApi(rentalCode) {

    return requestRental(
        '/' + encodeURIComponent(rentalCode) + '/cancel',
        {
            method: 'PATCH'
        }
    )
}