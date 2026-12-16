import { useState } from 'react'
import { useNavigate } from 'react-router'
import checkSearch from '../../utils/checkSearch'
import './SearchBar.css'

function SearchBar({ types, selectedType, onTypeChange }) {
    const navigate = useNavigate()
    const [result, setResult] = useState(null)

    function handleSubmit(event) {
        event.preventDefault()

        // Lấy dữ liệu form
        const data = new FormData(event.currentTarget)

        // Kiểm tra dữ liệu
        const search = checkSearch(data)

        if (search.error) {
            setResult(search)
            return
        }

        // Tạo tham số tìm kiếm
        const params = new URLSearchParams(data)

        // Chuyển sang trang kết quả
        navigate('/xe?' + params.toString())
    }

    const message = result?.error ||
        'Chọn thời gian để tính số ngày thuê.'

    return (
        <div className="container search-wrap" id="thue-xe">

            <form
                className="search-form"
                onSubmit={handleSubmit}
                onChange={() => setResult(null)}
                noValidate
            >

                {/* Ngày nhận xe */}
                <label>
                    Nhận xe

                    <input
                        type="datetime-local"
                        name="pickup"
                        required
                    />
                </label>

                {/* Ngày trả xe */}
                <label>
                    Trả xe

                    <input
                        type="datetime-local"
                        name="dropoff"
                        required
                    />
                </label>

                {/* Loại xe */}
                <label>
                    Loại xe

                    <select
                        name="type"
                        value={selectedType}
                        onChange={event => onTypeChange(event.target.value)}
                    >
                        <option>Tất cả loại xe</option>

                        {types.map(item => (
                            <option
                                key={item.name}
                                value={item.name}
                            >
                                {item.name}
                            </option>
                        ))}
                    </select>
                </label>

                {/* Khoảng giá */}
                <label>
                    Giá / ngày

                    <select name="price">
                        <option value="all">Tất cả mức giá</option>
                        <option value="low">Dưới 150.000 đ</option>
                        <option value="mid">150.000 – 200.000 đ</option>
                        <option value="high">Trên 200.000 đ</option>
                    </select>
                </label>

                {/* Nút tìm kiếm */}
                <button type="submit">
                    Tìm xe trống
                </button>

                {/* Thông báo */}
                <p
                    className={result?.error ? 'search-error' : ''}
                    role="status"
                >
                    {message}
                </p>

            </form>

        </div>
    )
}

export default SearchBar