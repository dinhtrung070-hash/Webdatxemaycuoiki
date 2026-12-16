import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const questions = [
    [
        'Làm sao biết xe còn trống?',
        'Chọn giờ nhận, giờ trả rồi nhấn “Tìm xe trống” để xem xe phù hợp.'
    ],
    [
        'Tôi có thể hủy khi nào?',
        'Bạn có thể hủy trước giờ nhận nếu xe chưa được bàn giao.'
    ],
    [
        'Cần chuẩn bị gì khi nhận xe?',
        'Mang theo giấy phép lái xe và mã đặt thuê.'
    ],
    [
        'Tôi xem lịch sử thuê ở đâu?',
        'Đăng nhập, mở menu tài khoản và chọn “Lượt thuê của tôi”.'
    ]
]
export default function Faq() {
    const [openIndex, setOpenIndex] = useState(0)

    return (
        <section className="faq" id="hoi-dap">

            <div>
                <h2>Bạn muốn biết thêm?</h2>
                <p>Những điều cần biết trước khi thuê xe.</p>
            </div>

            <div>

                {questions.map(([question, answer], index) => {

                    const open = openIndex === index

                    return (
                        <div className="faq-item" key={question}>

                            <h3>
                                <button
                                    type="button"
                                    aria-expanded={open}
                                    aria-controls={`answer-${index}`}
                                    onClick={() =>
                                        setOpenIndex(open ? null : index)
                                    }
                                >
                                    {question}

                                    {open
                                        ? <Minus size={18} />
                                        : <Plus size={18} />
                                    }
                                </button>
                            </h3>

                            <div
                                className="faq-answer"
                                id={`answer-${index}`}
                                aria-hidden={!open}
                            >
                                <p>{answer}</p>
                            </div>

                        </div>
                    )
                })}

            </div>

        </section>
    )
}