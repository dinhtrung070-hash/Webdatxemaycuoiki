import express from 'express'

import {
    getVehicles,
    getCalendar
} from '../controllers/vehicleController.js'

const router = express.Router()

// Lấy danh sách xe
router.get('/', getVehicles)

// Lấy lịch trống của một chiếc xe
router.get('/:code/calendar', getCalendar)

export default router