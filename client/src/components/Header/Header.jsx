import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link } from 'react-router'
import AccountMenu from './AccountMenu'
import './Header.css'

function Header({ account, onLogout }) {
    const [menuOpen, setMenuOpen] = useState(false)
    function closeMenu() {
        setMenuOpen(false)
    }
    return (
        <header className="header">
            <div className="container header-container">

                {/* Logo */}
                <Link to="/" className="header-logo" onClick={closeMenu}>
                    Rong<span>.</span>
                </Link>

                {/* Menu điều hướng */}
                <nav
                    id="main-menu"
                    className={`header-nav ${menuOpen ? 'active' : ''}`}
                >
                    <Link to="/#thue-xe" onClick={closeMenu}>
                        Thuê xe
                    </Link>
                    <Link to="/#bang-gia" onClick={closeMenu}>
                        Bảng giá
                    </Link>
                    <Link to="/#cach-thue" onClick={closeMenu}>
                        Cách thuê
                    </Link>
                    <Link to="/#cua-hang" onClick={closeMenu}>
                        Cửa hàng
                    </Link>
                    <Link to="/#hoi-dap" onClick={closeMenu}>
                        Hỏi đáp
                    </Link>
                </nav>

                {/* Khu vực tài khoản */}
                <div className="header-actions">

                    {account ? (

                        <AccountMenu
                            account={account}
                            onLogout={onLogout}
                            closeMenu={closeMenu}
                        />

                    ) : (

                        <>

                            <Link
                                to="/dang-nhap"
                                className="login-btn"
                                onClick={closeMenu}
                            >
                                Đăng nhập
                            </Link>

                            <Link
                                to="/dang-ky"
                                className="register-btn"
                                onClick={closeMenu}
                            >
                                Đăng ký
                            </Link>

                        </>

                    )}

                </div>

                {/* Menu trên điện thoại */}
                <button
                    type="button"
                    className="menu-toggle"
                    aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
                    aria-expanded={menuOpen}
                    aria-controls="main-menu"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

            </div>
        </header>
    )
}

export default Header