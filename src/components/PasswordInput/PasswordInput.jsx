import { useId, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import './PasswordInput.css'

export default function PasswordInput({
    name = 'password',
    label = 'Mật khẩu',
    placeholder = 'Nhập mật khẩu',
    autoComplete = 'current-password',
    minLength,
    hint,
    error
}) {
    const id = useId()
    const [visible, setVisible] = useState(false)

    const note = error || hint

    return (
        <div className="password-field">

            {/* Tiêu đề */}
            <label htmlFor={id}>
                {label}
            </label>

            {/* Ô nhập mật khẩu */}
            <div className="password-box">

                <input
                    id={id}
                    type={visible ? 'text' : 'password'}
                    name={name}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    minLength={minLength}
                    aria-invalid={!!error}
                    aria-describedby={note ? id + '-note' : undefined}
                    required
                />

                {/* Nút ẩn hiện mật khẩu */}
                <button
                    type="button"
                    aria-label={`${visible ? 'Ẩn' : 'Hiện'} nội dung ô ${label}`}
                    onClick={() => setVisible(prev => !prev)}
                >
                    {visible
                        ? <EyeOff size={18} />
                        : <Eye size={18} />
                    }
                </button>

            </div>

            {/* Hướng dẫn hoặc thông báo lỗi */}
            {note && (
                <small
                    id={id + '-note'}
                    role={error ? 'alert' : undefined}
                >
                    {note}
                </small>
            )}

        </div>
    )
}