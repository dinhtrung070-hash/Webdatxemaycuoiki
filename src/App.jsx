import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router'

import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'

import Home from './pages/Home/Home'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import SearchResults from './pages/SearchResults/SearchResults'

import './App.css'

function App() {
    const location = useLocation()

useEffect(() => {
    if (location.hash) {
        const id = location.hash.slice(1)

        document.getElementById(id)?.scrollIntoView()
    } else {
        window.scrollTo(0, 0)
    }
}, [location])
    return (
        <>
            <Header />

            <Routes>

                {/* Trang chủ */}
                <Route path="/" element={<Home />} />

                {/* Kết quả tìm kiếm xe */}
                <Route path="/xe" element={<SearchResults />} />

                {/* Đăng nhập */}
                <Route path="/dang-nhap" element={<Login />} />

                {/* Đăng ký */}
                <Route path="/dang-ky" element={<Register />} />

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