import { NavLink, Outlet } from 'react-router'

import {
    CalendarDays,
    UserRound,
    LogOut
} from 'lucide-react'


import './AccountLayout.css'

export default function AccountLayout({ renter, onLogout }) {

    return (
        <div className="container account-layout">

            {/* SIDEBAR */}
            <aside className="account-sidebar">

                {/* Thông tin người dùng */}
                <div className="account-user">

                    <span className="account-avatar">
                        {renter.initials}
                    </span>

                    <strong>{renter.name}</strong>

                </div>

                {/* Menu tài khoản */}
                <nav aria-label="Tài khoản">

                    <NavLink to="/luot-thue">

                        <CalendarDays size={19} />

                        Lượt thuê của tôi

                    </NavLink>

                    <NavLink to="/ho-so">

                        <UserRound size={19} />

                        Hồ sơ cá nhân

                    </NavLink>

                </nav>

                <button type="button" className="account-exit logout-btn" onClick={onLogout}>
                    <LogOut size={19} /> Đăng xuất
                </button>
            </aside>

            {/* NỘI DUNG BÊN PHẢI */}
            <Outlet />

        </div>
    )
}
