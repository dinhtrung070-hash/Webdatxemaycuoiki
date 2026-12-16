// Hàm gọi API dùng chung cho nhân viên
async function requestStaff(path, options = {}) {

    const response = await fetch('/api/staff' + path, {
        credentials: 'include',
        cache: 'no-store',
        ...options
    })

    const result = await response.json()

    if (!response.ok || !result.success) {

        throw new Error(
            result.message || 'Yêu cầu thất bại.'
        )
    }

    return result.data
}

// Lấy toàn bộ đội xe
export function getStaffFleetApi() {

    return requestStaff('/fleet')
}
// Cập nhật trạng thái xe
export function updateVehicleStatusApi(code, status) {

    return requestStaff(
        '/vehicles/' + encodeURIComponent(code) + '/status',
        {
            method: 'PATCH',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({ status })
        }
    )
}
// Thêm hoặc chỉnh sửa loại xe
export function saveVehicleTypeApi(data) {

    const path = data.id
        ? '/types/' + encodeURIComponent(data.id)
        : '/types'

    return requestStaff(path, {

        method: data.id ? 'PATCH' : 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify(data)
    })
}
// Thêm và chỉnh sửa xe
export function saveVehicleApi(data, editingCode) {

    const path = editingCode
        ? '/vehicles/' + encodeURIComponent(editingCode)
        : '/vehicles'

    return requestStaff(path, {

        method: editingCode ? 'PATCH' : 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify(data)
    })
}
export const getOrders = () => requestStaff('/rentals')
export const saveInspection = (code, body) =>
    requestStaff('/rentals/' + encodeURIComponent(code) + '/inspections', {
        method: 'POST', headers: {'Content-Type':'application/json'},
        body: JSON.stringify(body)
    })
