import { staffOrders, recordInspection } from '../services/inspectionService.js'
import express from 'express'

import {
    requireAuth,
    requireRole
} from '../middleware/authMiddleware.js'

import {
    getFleet,
    changeVehicleStatus,
    saveType,
    saveBike
} from '../controllers/staffController.js'

const router = express.Router()

// Tất cả API bên dưới đều yêu cầu quyền nhân viên
router.use(requireAuth, requireRole('staff'))

// Lấy danh sách đội xe
router.get('/fleet', getFleet)
// Cập nhật trạng thái xe
router.patch(
    '/vehicles/:code/status',
    changeVehicleStatus
)
// Thêm loại xe
router.post('/types', saveType)

// Chỉnh sửa loại xe
router.patch('/types/:id', saveType)

// Thêm xe
router.post('/vehicles', saveBike)

// Chỉnh sửa xe
router.patch('/vehicles/:code', saveBike)

router.get('/rentals', async (req,res) => {
    try {
        res.set('Cache-Control','no-store').json({success:true,data:await staffOrders()})
    } catch(err) {
        console.error(err.code)
        res.status(500).json({success:false,message:'Không tải được hợp đồng.'})
    }
})

router.post('/rentals/:code/inspections', async (req,res) => {
    try {
        await recordInspection(req.params.code,req.user.id,req.body)
        res.status(201).json({success:true,data:true})
    } catch(err) {
        if (!err.businessStatus) console.error(err.code)
        res.status(err.businessStatus || 500).json({success:false,
            message:err.businessStatus ? err.message : 'Không lưu được biên bản.'})
    }
})
export default router