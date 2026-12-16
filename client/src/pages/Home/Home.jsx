import { useEffect, useState } from 'react'
import { fetchVehicles } from '../../services/vehicleApi'
import { ArrowRight, Tag, Motorbike, CalendarClock } from 'lucide-react'
import heroImage from '../../assets/images/rong-hero.png'
import xeSo from '../../assets/images/xe-so.png'
import xeGa from '../../assets/images/xe-tay-ga.png'
import xeCon from '../../assets/images/xe-con-tay.png'
import SearchBar from '../../components/SearchBar/SearchBar'
import VehicleCard from '../../components/VehicleCard/VehicleCard'
import RentalGuide from './RentalGuide'
import StoreInfo from './StoreInfo'
import Faq from './Faq'
import './Home.css'

const bikeTypes = [
    {
        name: 'Xe số',
        title: 'Gọn nhẹ\nmỗi ngày',
        image: xeSo
    },
    {
        name: 'Xe tay ga',
        title: 'Thoải mái\ndạo phố',
        image: xeGa
    },
    {
        name: 'Xe côn tay',
        title: 'Cá tính\nmạnh mẽ',
        image: xeCon
    }
]

const ALL = 'Tất cả loại xe'

const filters = [
    ALL,
    ...bikeTypes.map(item => item.name)
]

function Home({ vehicles = [] }) {
    const [selectedType, setSelectedType] = useState(ALL)
    const [showAll, setShowAll] = useState(false)

    const [latestVehicles, setLatestVehicles] = useState(null)

    useEffect(() => {
        let active = true
        let timer

        async function refreshVehicles() {
            try {
                const data = await fetchVehicles()
                if (active) setLatestVehicles(data)
            } catch (error) {
                console.error('Không thể cập nhật danh sách xe', error)
            } finally {
                if (active) timer = setTimeout(refreshVehicles, 60000)
            }
        }

        refreshVehicles()
        return () => {
            active = false
            clearTimeout(timer)
        }
    }, [])

    const filtered = (latestVehicles ?? vehicles).filter(vehicle =>
        !Number(vehicle.busyNow) &&
        (selectedType === ALL || vehicle.type === selectedType)
    )

    const visible = showAll
        ? filtered
        : filtered.slice(0, 3)

    return (
        <main>

            {/* Hero Banner */}
            <section className="hero">

                {/* Nội dung bên trái */}
                <div className="container hero-content">

                    <p className="hero-label">
                        RONG - THUÊ XE MÁY
                    </p>

                    <h1>
                        Đi một vòng.
                        <br />
                        Thấy nhiều hơn.
                    </h1>

                    <p className="hero-description">
                        Chọn xe hợp nhu cầu, xem giá rõ ràng
                        và đặt lịch nhanh trong vài bước.
                    </p>

                    <a className="hero-button" href="#thue-xe">
                        Khám phá xe
                        <ArrowRight size={18} aria-hidden="true" />
                    </a>

                </div>

                {/* Hình ảnh bên phải */}
                <figure className="hero-photo">
                    <img
                        src={heroImage}
                        alt="Xe Honda Vision trắng trước cửa hàng Rong"
                    />
                    <figcaption>

                    </figcaption>
                </figure>

            </section>

            <SearchBar
                types={bikeTypes}
                selectedType={selectedType}
                onTypeChange={setSelectedType}
            />
            <div className="container">

                {/* Lợi ích khi thuê xe */}
                <ul className="benefits">

                    <li>
                        <Tag />
                        Giá rõ trước khi đặt
                    </li>

                    <li>
                        <Motorbike />
                        Chọn đúng chiếc xe
                    </li>

                    <li>
                        <CalendarClock />
                        Hủy trước giờ nhận
                    </li>

                </ul>

                {/* Danh mục xe */}
                <section className="bike-types">

                    <h2>Một chiếc xe hợp cách bạn đi</h2>

                    <div className="type-grid">

                        {bikeTypes.map(item => (
                            <a
                                key={item.name}
                                className="type-card"
                                href="#thue-xe"
                                onClick={() => setSelectedType(item.name)}
                                style={{
                                    backgroundImage: `url("${item.image}")`
                                }}
                            >
                                <strong>{item.title}</strong>

                                <span>{item.name}</span>

                                <ArrowRight size={18} />
                            </a>
                        ))}

                    </div>

                </section>
                {/* Danh sách xe */}
                <section className="catalog" id="bang-gia">

                    <h2>Chọn xe cho chuyến đi tới</h2>

                    {/* Thanh lọc xe */}
                    <div className="catalog-filters">

                        {filters.map(type => (
                            <button
                                key={type}
                                type="button"
                                aria-pressed={selectedType === type}
                                onClick={() => setSelectedType(type)}
                            >
                                {type === ALL ? 'Tất cả' : type}
                            </button>
                        ))}

                        {/* Nút xem toàn bộ */}
                        {filtered.length > 3 && (
                            <button
                                type="button"
                                className="catalog-more"
                                aria-expanded={showAll}
                                onClick={() => setShowAll(!showAll)}
                            >
                                {showAll ? 'Thu gọn' : 'Xem toàn bộ xe'}

                                <ArrowRight size={16} />
                            </button>
                        )}

                    </div>

                    {/* Hiển thị các thẻ xe */}
                    <div className="vehicle-grid">

                        {visible.length === 0 && <p>Hiện chưa có xe phù hợp.</p>}
                        {visible.map(vehicle => (
                            <VehicleCard
                                key={vehicle.code}
                                vehicle={vehicle}
                            />
                        ))}

                    </div>

                    <p>
                        Giá hiển thị theo ngày. Tổng tiền được tính theo lịch của bạn.
                    </p>

                </section>
                {/* Hướng dẫn thuê xe */}
                <RentalGuide />
                {/* Lưu ý và thông tin cửa hàng */}
                <StoreInfo />
                {/* Câu hỏi thường gặp */}
                <Faq />
            </div>

            {/* Banner cuối trang */}
            <section className="home-cta">

                <div className="container cta-content">

                    <h2>Chuyến đi bắt đầu từ một chiếc xe.</h2>

                    <a href="#thue-xe" className="hero-button">
                        Chọn thời gian thuê
                        <ArrowRight size={18} aria-hidden="true" />
                    </a>

                </div>

            </section>

        </main>
    )
}

export default Home
