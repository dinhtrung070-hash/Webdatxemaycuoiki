import { useState, useEffect } from 'react'
import { getStaffFleetApi, getOrders } from '../../services/staffApi'
import { Link, NavLink, Outlet, Route, Routes, useLocation } from 'react-router'
import { House, Motorbike, Layers, FileText, ChartColumn, ExternalLink, LogOut, ChevronRight, ChevronDown } from 'lucide-react'
import { listVehicles } from './data'
import Overview from './Overview'
import Fleet from './Fleet'
import VehicleEditor from './VehicleEditor'
import VehicleTypes from './VehicleTypes'
import { Contracts, Inspection } from './Contracts'
import Reports from './Reports'
import './Staff.css'

const menu = [
    ['', 'Tổng quan', House],
    ['doi-xe', 'Đội xe', Motorbike],
    ['loai-xe', 'Loại xe', Layers],
    ['hop-dong', 'Hợp đồng', FileText],
    ['bao-cao', 'Báo cáo', ChartColumn]
]

function Layout({ account, onLogout }) {
    const { pathname } = useLocation()
    const section = pathname.split('/')[2] || ''
    const title = menu.find(([path]) => path === section)?.[1] || 'Không tìm thấy trang'
    const [fleet, setFleet] = useState(null)
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {

        let active = true

        async function loadFleet() {
            setError('')
            setLoading(true)

            try {

                const [data, rentals] = await Promise.all([getStaffFleetApi(), getOrders()])

                if (active) {
                    setFleet(data)
                    setOrders(rentals)
                }

            } catch (err) {

                if (active) {
                    setError(err.message)
                }

            } finally {

                if (active) {
                    setLoading(false)
                }
            }
        }

        loadFleet()

        return () => {
            active = false
        }

    }, [pathname])

    return (
        <div className="staff">
            <aside className="st-side">
                <Link to="/nhan-vien" className="st-brand">Rong<span>.</span><small>Quản lý cửa hàng</small></Link>
                <nav aria-label="Nghiệp vụ">
                    {menu.map(([path, label, Icon]) => (
                        <NavLink key={path} end={!path} to={path || '.'}>
                            <Icon size={20} />{label}
                        </NavLink>
                    ))}
                </nav>
                <div className="st-links">
                    <Link to="/"><ExternalLink size={19} />Xem trang thuê xe</Link>
                    <button type="button" className="logout-btn" onClick={onLogout}><LogOut size={19} />Đăng xuất</button>
                </div>
            </aside>
            <div className="st-body">
                <header className="st-top">
                    <div className="st-row">
                        <Link to="/nhan-vien" aria-label="Tổng quan"><House size={19} /></Link>
                        <ChevronRight size={16} /><b>{title}</b>
                    </div>
                    <details key={pathname} className="st-user">
                        <summary><b>{account.initials}</b><span>{account.name}<small>Nhân viên</small></span><ChevronDown size={16} /></summary>
                        <div className="st-card st-links">
                            <Link to="/">Xem trang thuê xe</Link>
                            <button type="button" className="logout-btn" onClick={onLogout}>Đăng xuất</button>
                        </div>
                    </details>
                </header>
                <main className="st-main">

                    {loading ? (

                        <p>Đang tải dữ liệu...</p>

                    ) : error ? (

                        <p role="alert">{error}</p>

                    ) : fleet && orders ? (

                        <Outlet
                            key={pathname}
                            context={{
                                fleet,
                                orders,
                                account,
                                setFleet,
                                bikes: listVehicles(fleet)
                            }}
                        />

                    ) : (

                        <p>Không thể tải dữ liệu.</p>

                    )}

                </main>
            </div>
        </div>
    )
}

export default function StaffApp({ account, onLogout }) {
    return (
        <Routes>
            <Route path="/nhan-vien" element={<Layout account={account} onLogout={onLogout} />}>
                <Route index element={<Overview />} />
                <Route path="doi-xe" element={<Fleet />} />
                <Route path="doi-xe/them" element={<VehicleEditor key="new" />} />
                <Route path="doi-xe/:code" element={<VehicleEditor />} />
                <Route path="loai-xe" element={<VehicleTypes />} />
                <Route path="hop-dong" element={<Contracts />} />
                <Route path="hop-dong/:id" element={<Inspection />} />
                <Route path="bao-cao" element={<Reports />} />
                <Route path="*" element={<Link to="/nhan-vien">Không tìm thấy trang. Về tổng quan →</Link>} />
            </Route>
        </Routes>
    )
}
