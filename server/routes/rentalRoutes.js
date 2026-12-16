import express from 'express'

import {
    bookVehicle,
    getRentalDetail,
    listMyRentals,
    cancelMyRental
} from '../controllers/rentalController.js'
import {
    requireAuth,
    requireRole
} from '../middleware/authMiddleware.js'

const router = express.Router()

// Đặt thuê xe
router.post(
    '/',
    requireAuth,
    requireRole('customer'),
    bookVehicle
)
// Lấy danh sách đơn thuê của tôi
router.get(
    '/',
    requireAuth,
    requireRole('customer'),
    listMyRentals
)
// Xem chi tiết đơn thuê
router.get(
    '/:rentalCode',
    requireAuth,
    requireRole('customer'),
    getRentalDetail
)
// Hủy đơn thuê
router.patch(
    '/:rentalCode/cancel',
    requireAuth,
    requireRole('customer'),
    cancelMyRental
)
export default router