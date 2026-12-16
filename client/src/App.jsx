import { fetchVehicles } from './services/vehicleApi'
import { setVehicleData } from './pages/Staff/data'
import { useEffect, useState } from 'react'
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router'

import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'

import Home from './pages/Home/Home'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import SearchResults from './pages/SearchResults/SearchResults'
import VehicleDetail from './pages/VehicleDetail/VehicleDetail'
import Booking from './pages/Booking/Booking'
import MyRentals from './pages/MyRentals/MyRentals'
import AccountLayout from './pages/Account/AccountLayout'
import Profile from './pages/Account/Profile'
import { getCurrentUser, logoutAccount, licenseFields } from './services/authApi'

import StaffApp from './pages/Staff/StaffApp'
import './App.css'

function toRenter(user) {
    if (!user) return null

    const name = user.fullName.trim()
    const initials = name.split(/\s+/).slice(-2)
        .map(word => word[0]).join('').toUpperCase()

    return {
        id: user.id,
        role: user.role,
        name,
        initials,
        phone: user.phone.slice(0, 3) + ' ••• •• ' + user.phone.slice(-2),
        ...licenseFields(user)
    }
}

function App() {
    const navigate = useNavigate()
    const [renter, setRenter] = useState(null)

    function handleLogin(user) {
        setRenter(toRenter(user))
    }

    async function handleLogout() {
        try {
            await logoutAccount()
            setRenter(null)
            navigate('/dang-nhap', { replace: true })
        } catch {
            window.alert('Chưa đăng xuất được. Hãy kiểm tra kết nối và thử lại.')
        }
    }
    // Trạng thái tải dữ liệu xe
    const [loading, setLoading] = useState(true)
    const [vehicles, setVehicles] = useState([])
    const [loadError, setLoadError] = useState('')

    // Tải danh sách xe từ backend
    useEffect(() => {

        let ignore = false

        async function loadVehicles() {

            try {

                const [vehicles, user] = await Promise.all([
                    fetchVehicles(),
                    getCurrentUser()
                ])

                if (!ignore) {
                    setVehicleData(vehicles)
                    setVehicles(vehicles)
                    setRenter(toRenter(user))
                }

            } catch (error) {

                if (!ignore) {
                    setLoadError(error.message)
                }

            } finally {

                if (!ignore) {
                    setLoading(false)
                }
            }
        }

        loadVehicles()

        return () => {
            ignore = true
        }

    }, [])
    function saveProfile(changes) {
        setRenter(prev => ({ ...prev, ...changes }))
    }

    const location = useLocation()

    useEffect(() => {
        if (location.hash) {
            const id = location.hash.slice(1)

            document.getElementById(id)?.scrollIntoView()
        } else {
            window.scrollTo(0, 0)
        }
    }, [location.pathname, location.hash])

    // Khu vực quản lý dành cho nhân viên
    // Đang tải dữ liệu
    if (loading) {
        return (
            <div className="container">
                <p>Đang tải dữ liệu xe...</p>
            </div>
        )
    }

    // Lỗi kết nối backend
    if (loadError) {
        return (
            <div className="container">
                <h2>Không thể tải dữ liệu</h2>

                <p>{loadError}</p>

                <button onClick={() => window.location.reload()}>
                    Thử lại
                </button>
            </div>
        )
    }
    const staff = renter?.role === 'staff'
    const customer = renter?.role === 'customer'
    const path = location.pathname

    if (path === '/nhan-vien' || path.startsWith('/nhan-vien/')) {
        if (!renter) return <Navigate to="/dang-nhap" replace />
        if (!staff) return <Navigate to="/" replace />
        return <StaffApp account={renter} onLogout={handleLogout} />
    }

    const loginRedirect = (
        <Navigate
            to={staff ? '/nhan-vien' : '/dang-nhap' + location.search}
            state={{ from: path }}
            replace
        />
    )

    return (
        <>
            <Header account={renter} onLogout={handleLogout} />
            <Routes>

                <Route
                    path="/"
                    element={<Home vehicles={vehicles} />}
                />

                {/* Kết quả tìm kiếm xe */}
                <Route path="/xe" element={<SearchResults />} />
                {/* Chi tiết xe */}
                <Route path="/xe/:code" element={<VehicleDetail account={renter} />} />

                {/* Xác nhận đặt thuê */}
                <Route path="/xac-nhan-dat-thue" element={customer ? <Booking renter={renter} /> : loginRedirect} />

                {/* Khu vực tài khoản khách hàng */}
                <Route element={customer
                    ? <AccountLayout renter={renter} onLogout={handleLogout} />
                    : loginRedirect
                }>

                    {/* Lượt thuê và chi tiết lượt thuê */}
                    <Route
                        path="/luot-thue/:id?"
                        element={
                            <MyRentals key={location.pathname} customerId={renter?.id} />
                        }
                    />

                    {/* Hồ sơ cá nhân */}
                    <Route
                        path="/ho-so"
                        element={
                            <Profile
                                renter={renter}
                                onSave={saveProfile}
                            />
                        }
                    />

                </Route>

                {/* Đăng nhập */}
                <Route
                    path="/dang-nhap"
                    element={renter
                        ? <Navigate to={staff ? '/nhan-vien' : '/'} replace />
                        : <Login onLogin={handleLogin} />
                    }
                />

                {/* Đăng ký */}
                <Route
                    path="/dang-ky"
                    element={renter
                        ? <Navigate to={staff ? '/nhan-vien' : '/'} replace />
                        : <Register />
                    }
                />

                {/* Đường dẫn không tồn tại */}
                <Route
                    path="*"
                    element={
                        <main className="container">
                            <h1>404 - Không tìm thấy trang</h1>
                        </main>
                    }
                />

            </Routes>

            <Footer />
        </>
    )
}

export default App