import { IdCard, Ticket, Clock, MapPin } from 'lucide-react'
import storeImage from '../../assets/images/cua-hang-rong.jpg'

const reminders = [
    {
        icon: IdCard,
        title: 'Giấy phép lái xe',
        text: 'Mang theo để đối chiếu.'
    },
    {
        icon: Ticket,
        title: 'Mã đặt thuê',
        text: 'Xem trong Lượt thuê của tôi.'
    },
    {
        icon: Clock,
        title: 'Đúng giờ đã chọn',
        text: 'Kiểm tra lại giờ và nơi nhận.'
    }
]
export default function StoreInfo() {
    return (
        <>
            {/* Lưu ý trước khi nhận xe */}
            <section className="pickup-notes">

                <h2>Trước khi đến nhận xe</h2>

                {reminders.map(({ icon: Icon, title, text }) => (

                    <div className="pickup-item" key={title}>

                        <Icon aria-hidden="true" />

                        <div>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </div>

                    </div>

                ))}

            </section>

            {/* Thông tin cửa hàng */}
            <section className="store" id="cua-hang">

                <h2>Hẹn gặp tại Rong</h2>

                <div className="store-layout">

                    <img
                        src={storeImage}
                        alt="Mặt tiền cửa hàng cho thuê xe Rong"
                        loading="lazy"
                    />

                    <div>

                        <h3>Cửa hàng Rong</h3>

                        <p className="store-address">
                            <MapPin size={18} aria-hidden="true" />
                            123 Đường Láng, Đống Đa, Hà Nội
                        </p>

                        <p>
                            Nhận và trả xe trực tiếp tại cửa hàng.
                        </p>

                        <details>
                            <summary>
                                Xem hướng dẫn nhận xe
                            </summary>

                            <p>
                                Đưa mã đặt thuê và giấy phép lái xe
                                cho nhân viên. Cùng kiểm tra biển số,
                                số km và tình trạng xe trước khi nhận.
                            </p>
                        </details>

                    </div>

                </div>

            </section>
        </>
    )
}