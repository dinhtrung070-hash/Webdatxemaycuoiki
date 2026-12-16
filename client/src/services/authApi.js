// Đăng ký tài khoản
export async function registerAccount(data) {

    const response = await fetch('/api/auth/register', {
        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify(data)
    })

    const result = await response.json()

    return result
}
async function requestAuth(path, options = {}) {
    const response = await fetch('/api/auth/' + path, {
        credentials: 'include',
        cache: 'no-store',
        ...options
    })

    if (path === 'me' && response.status === 401) return null

    const result = await response.json()

    if (!response.ok || !result.success) {
        throw new Error(result.message || 'Yêu cầu tài khoản thất bại.')
    }

    return result.data
}

export function loginAccount(data) {
    return requestAuth('login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
}

export function getCurrentUser() {
    return requestAuth('me')
}

export function logoutAccount() {
    return requestAuth('logout', { method: 'POST' })
}
// Cập nhật hồ sơ
export function updateProfileApi(data) {

    return requestAuth('profile', {
        method: 'PATCH',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify(data)
    })
}
export function updateLicenseApi(form) {
    return requestAuth('license', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
    })
}
export function licenseFields(user) {
    return {
        license: user.licenseLast4
            ? 'Hạng ' + user.licenseClass + ' · Số kết thúc ' + user.licenseLast4
            : 'Chưa cập nhật',
        licenseClass: user.licenseClass,
        licenseDate: user.licenseDate
    }
}
// Đổi mật khẩu
export function changePasswordApi(data) {

    return requestAuth('password', {
        method: 'PATCH',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify(data)
    })
}