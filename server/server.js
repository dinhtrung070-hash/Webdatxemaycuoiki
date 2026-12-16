import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import vehicleRoutes from './routes/vehicleRoutes.js'
import authRoutes from './routes/authRoutes.js'
import rentalRoutes from './routes/rentalRoutes.js'
import sessionMiddleware from './config/session.js'
import staffRoutes from './routes/staffRoutes.js'
import { fileURLToPath } from 'node:url'

// Khởi tạo Express
const app = express()

const PORT = process.env.PORT || 5000

// Middleware
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))

// Cho phép nhận dữ liệu ảnh từ form nhân viên
app.use(
    '/api/staff/vehicles',
    express.json({ limit: '5mb' })
)

app.use(express.json())

// Cho phép truy cập ảnh xe
app.use(
    '/api/uploads',
    express.static(
        fileURLToPath(new URL('./uploads/', import.meta.url))
    )
)
// Quản lý phiên đăng nhập
app.use(sessionMiddleware)
// API quản lý xe
app.use('/api/vehicles', vehicleRoutes)
// API tài khoản
app.use('/api/auth', authRoutes)
// API quản lý thuê xe
app.use('/api/rentals', rentalRoutes)
// API dành cho nhân viên
app.use('/api/staff', staffRoutes)

// API kiểm tra server
app.get('/', (req, res) => {
    res.json({
        message: 'Rong Backend đang hoạt động!'
    })
})

// Khởi động server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})