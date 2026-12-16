export default function checkSearch(data) {
    const start = Date.parse(data.get('pickup'))
    const end = Date.parse(data.get('dropoff'))

    // Kiểm tra ngày giờ
    if (!Number.isFinite(start) || !Number.isFinite(end)) {
        return {
            error: 'Chọn đủ ngày giờ nhận và trả xe.'
        }
    }

    // Kiểm tra thời gian nhận
    if (start <= Date.now()) {
        return {
            error: 'Giờ nhận xe phải ở trong tương lai.'
        }
    }

    // Kiểm tra thời gian trả
    if (end <= start) {
        return {
            error: 'Giờ trả xe phải sau giờ nhận xe.'
        }
    }

    // Tính số ngày thuê
    const days = Math.ceil(
        (end - start) / (24 * 60 * 60 * 1000)
    )

    return {
        start,
        end,
        days,
        type: data.get('type'),
        price: data.get('price')
    }
}