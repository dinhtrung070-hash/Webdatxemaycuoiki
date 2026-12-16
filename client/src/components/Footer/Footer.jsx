import './Footer.css'
import { Link } from 'react-router'
const currentYear = new Date().getFullYear()
export default function Footer() {
    return (
        <footer className="site-footer">

            <div className="container">

                <div className="footer-grid">

                    {/* Logo */}
                    <div>
                        <Link to="/" className="footer-logo">
                            Rong<span>.</span>
                        </Link>
                        <p>Thuê xe rõ ràng. Đi lại chủ động.</p>
                    </div>

                    {/* Khám phá */}
                    <nav aria-label="Khám phá">
                        <h3>Khám phá</h3>

                        <Link to="#thue-xe">Thuê xe</Link>
                        <Link to="#bang-gia">Bảng giá</Link>
                        <Link to="#cua-hang">Cửa hàng</Link>
                    </nav>

                    {/* Hướng dẫn */}
                    <nav aria-label="Hướng dẫn">
                        <h3>Hướng dẫn</h3>

                        <Link to="#cach-thue">Cách thuê</Link>
                        <Link to="#hoi-dap">Hỏi đáp</Link>
                    </nav>

                    {/* Tài khoản */}
                    <nav aria-label="Tài khoản">
                        <h3>Tài khoản</h3>

                        <Link to="/dang-nhap">Đăng nhập</Link>
                        <Link to="/dang-ky">Đăng ký</Link>

                        <Link to="/luot-thue"> Lượt thuê của tôi </Link>
                    </nav>

                </div>

                {/* Bản quyền */}
                <div className="footer-bottom">
                    <span>© {currentYear} Rong.</span>

                    <span>Điều khoản sử dụng</span>
                </div>

            </div>

        </footer>
    )
}