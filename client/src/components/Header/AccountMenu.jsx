import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'

import {
    ChevronDown,
    UserRound,
    CalendarDays,
    LogOut
} from 'lucide-react'

export default function AccountMenu({ account, closeMenu, onLogout }) {

    // Trạng thái dropdown
    const [open, setOpen] = useState(false)

    // Tham chiếu đến vùng menu và nút avatar
    const box = useRef(null)

    const trigger = useRef(null)

    // Mở hoặc đóng dropdown
    function toggle() {

        closeMenu()

        setOpen(prev => !prev)
    }

    // Đóng dropdown
    function close() {

        setOpen(false)
    }

    // Xử lý khi nhấn ra ngoài và nhấn Esc
    useEffect(() => {

        if (!open) return

        function outside(e) {

            if (!box.current?.contains(e.target)) {
                setOpen(false)
            }
        }

        function escape(e) {

            if (e.key === 'Escape') {

                setOpen(false)

                trigger.current?.focus()
            }
        }

        document.addEventListener('pointerdown', outside)
        document.addEventListener('focusin', outside)
        document.addEventListener('keydown', escape)

        return () => {

            document.removeEventListener('pointerdown', outside)
            document.removeEventListener('focusin', outside)
            document.removeEventListener('keydown', escape)

        }

    }, [open])

    return (
        <div className="account-menu" ref={box}>

            {/* Nút tài khoản */}
            <button
                ref={trigger}
                type="button"
                className="header-account"
                aria-label={`Tài khoản của ${account.name}`}
                aria-expanded={open}
                onClick={toggle}
            >

                <span className="account-avatar">
                    {account.initials}
                </span>

                <span className="account-name">
                    {account.name}
                </span>

                <ChevronDown
                    size={18}
                    aria-hidden="true"
                />

            </button>

            {/* Dropdown */}
            {open && (

                <nav
                    className="account-dropdown"
                    aria-label="Menu tài khoản"
                >

                    {account.role === 'staff' ? (
                        <Link to="/nhan-vien" onClick={close}>Quản lý cửa hàng</Link>
                    ) : (
                        <>
                            <Link to="/ho-so" onClick={close}>
                                <UserRound size={18} /> Hồ sơ cá nhân
                            </Link>
                            <Link to="/luot-thue" onClick={close}>
                                <CalendarDays size={18} /> Lượt thuê của tôi
                            </Link>
                        </>
                    )}
                    <button type="button" className="logout-btn" onClick={onLogout}>
                        <LogOut size={18} /> Đăng xuất
                    </button>
                </nav>

            )}

        </div>
    )
}