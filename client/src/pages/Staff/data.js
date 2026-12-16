// Dữ liệu xe được tải từ backend
let seed = []

export function setVehicleData(vehicles) {
    seed = vehicles
}

// Trạng thái hợp đồng
export const labels = {
    pending: 'Chờ nhận xe',
    active: 'Đang thuê',
    completed: 'Hoàn thành',
    cancelled: 'Đã hủy'
}

// Định dạng tiền Việt Nam
export const money = n =>
    Number(n).toLocaleString('vi-VN') + ' đ'

// Định dạng số
export const number = n =>
    Number(n).toLocaleString('vi-VN')

// Định dạng ngày
export const day = (date = new Date()) => {

    const d = new Date(date)

    const pad = n => String(n).padStart(2, '0')

    return [
        d.getFullYear(),
        pad(d.getMonth() + 1),
        pad(d.getDate())
    ].join('-')
}

// Định dạng ngày giờ
export const dateLabel = value =>
    value
        ? new Date(value).toLocaleString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
        : 'Chưa ghi nhận'

// Chuẩn hóa từ khóa tìm kiếm
export const keyOf = s =>
    s.trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/[^a-z0-9]/g, '')

// Chuyển dữ liệu xe sang cấu trúc đội xe
export function initialFleet() {

    const types = []

    const bikes = seed.map(({
        code,
        plate,
        km,
        image,
        ...model
    }) => {

        let type = types.find(
            t => t.name === model.name
        )

        if (!type) {

            type = {
                ...model,
                id: 'L' + (types.length + 1)
            }

            types.push(type)
        }

        return {
            code,
            plate,
            km,
            typeId: type.id,
            maintenance: false,
            note: '',
            photos: [image]
        }
    })

    return { types, bikes }
}

// Ghép thông tin xe và loại xe
export function listVehicles(fleet = initialFleet()) {

    if (!fleet) return []

    return fleet.bikes.map(b => ({

        ...fleet.types.find(t => t.id === b.typeId),

        ...b,

        image: b.photos[0]

    }))
}

// Thống kê doanh thu
export function summarize(orders, from, to) {

    const within = stamp =>
        stamp &&
        (!from || day(stamp) >= from) &&
        (!to || day(stamp) <= to)

    // Hợp đồng hoàn thành trong kỳ
    const done = orders.filter(o =>
        o.status === 'completed' &&
        within(o.back?.at)
    )

    // Hợp đồng được tạo trong kỳ
    const created = orders.filter(o =>
        within(o.createdAt)
    )

    // Tính tổng số lượt, số ngày và doanh thu
    const sum = list => list.reduce((s, o) => ({

        count: s.count + 1,

        days: s.days + o.days,

        total: s.total + Number(o.total)

    }), {
        count: 0,
        days: 0,
        total: 0
    })

    // Thống kê theo từng xe
    const rows = [...new Set(
        done.map(o => o.code)
    )].map(code => {

        const list = done.filter(o => o.code === code)

        const prices = [
            ...new Set(list.map(o => o.dailyPrice))
        ]

        return {
            code,
            name: list[0].vehicleName,
            plate: list[0].back.plate,

            price: prices.length === 1
                ? money(prices[0])
                : 'Nhiều mức giá',

            ...sum(list)
        }
    })

    return {
        rows,
        done: sum(done),
        created
    }
}