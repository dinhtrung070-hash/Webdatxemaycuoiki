import sharp from 'sharp'
import { randomUUID } from 'node:crypto'
import { mkdir, unlink } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const folder = fileURLToPath(
    new URL('../uploads/vehicles/', import.meta.url)
)

// Lưu ảnh xe
export async function saveVehicleImage(image) {

    const match = /^data:image\/(jpeg|png);base64,([A-Za-z0-9+/]+={0,2})$/
        .exec(image)

    if (!match) {
        throw new Error('INVALID_IMAGE')
    }

    const buffer = Buffer.from(match[2], 'base64')

    if (buffer.length > 512000) {
        throw new Error('INVALID_IMAGE')
    }

    await mkdir(folder, { recursive: true })

    const filename = randomUUID() + '.webp'

    const filePath = path.join(folder, filename)

    try {

        const photo = sharp(buffer, {
            limitInputPixels: 25000000
        })

        const metadata = await photo.metadata()

        if (!['jpeg', 'png'].includes(metadata.format)) {
            throw new Error('INVALID_IMAGE')
        }

        await photo
            .rotate()
            .resize({
                width: 1200,
                withoutEnlargement: true
            })
            .webp({ quality: 85 })
            .toFile(filePath)

        return '/api/uploads/vehicles/' + filename

    } catch (error) {

        await unlink(filePath).catch(() => {})

        if (error.code === 'ENOSPC' || error.code === 'EACCES') {
            throw error
        }

        throw new Error('INVALID_IMAGE')
    }
}

// Dọn ảnh mới khi giao dịch thất bại
export async function removeVehicleImage(url) {

    if (!/^\/api\/uploads\/vehicles\/[a-f0-9-]{36}\.webp$/.test(url)) {
        return
    }

    await unlink(
        path.join(folder, path.basename(url))
    ).catch(() => {})
}