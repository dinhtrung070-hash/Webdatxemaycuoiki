import handover from '../../assets/images/ban-giao-xe.jpg'

const steps = [
    {
        title: 'Chọn lịch và xe',
        text: 'Tìm xe phù hợp với thời gian của bạn.'
    },
    {
        title: 'Xác nhận đặt thuê',
        text: 'Kiểm tra nơi nhận và tổng tiền dự kiến.'
    },
    {
        title: 'Nhận xe',
        text: 'Đối chiếu số km và tình trạng xe.'
    },
    {
        title: 'Trả xe',
        text: 'Kiểm tra xe cùng nhân viên và hoàn tất hợp đồng.'
    }
]
export default function RentalGuide() {
    return (
        <section className="rental-guide" id="cach-thue">

            {/* Hình ảnh bên trái */}
            <img
                src={handover}
                alt="Nhân viên Rong bàn giao xe cho khách"
                loading="lazy"
            />

            {/* Hướng dẫn bên phải */}
            <div>

                <h2>Từ chọn xe đến trả xe</h2>

                <ol className="rental-steps">

                    {steps.map((step, index) => (

                        <li key={step.title}>

                            <span aria-hidden="true">
                                0{index + 1}
                            </span>

                            <div>
                                <h3>{step.title}</h3>
                                <p>{step.text}</p>
                            </div>

                        </li>

                    ))}

                </ol>

            </div>

        </section>
    )
}