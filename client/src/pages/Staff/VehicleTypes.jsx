import { useState } from 'react'
import { useOutletContext } from 'react-router'
import { Plus, X } from 'lucide-react'
import { money, keyOf } from './data'
import { saveVehicleTypeApi } from '../../services/staffApi'
import { Title, Table } from './Parts'

export default function VehicleTypes() {
    const { fleet, setFleet } = useOutletContext()
    const [saving, setSaving] = useState(false)
    const [query, setQuery] = useState('')
    const [edit, setEdit] = useState(null)
    const [error, setError] = useState('')
    const [notice, setNotice] = useState('')
    const rows = fleet.types.filter(t => keyOf(t.name + ' ' + t.brand).includes(keyOf(query)))

    function open(item) {
        setEdit(item)
        setError('')
        setNotice('')
    }

    async function submit(e) {

        e.preventDefault()

        if (saving) return

        const fields = Object.fromEntries(
            new FormData(e.currentTarget)
        )

        setSaving(true)
        setError('')

        try {

            const updatedFleet = await saveVehicleTypeApi({

                id: edit.id,

                name: fields.name.trim(),

                brand: fields.brand.trim(),

                type: fields.type,

                cc: Number(fields.cc),

                dailyPrice: Number(fields.dailyPrice),

                description: fields.description.trim()
            })

            setFleet(updatedFleet)

            open(null)

            setQuery('')

            setNotice(
                'Đã lưu ' + fields.name.trim() + '.'
            )

        } catch (err) {

            setError(err.message)

        } finally {

            setSaving(false)
        }
    }

    return <div className={edit ? 'st-columns st-type-layout' : ''}>
        <div>
            <Title title="Loại xe" />
            <div className="st-row st-tools">
                <button className="st-primary" onClick={() => open({})}><Plus size={18} />Thêm loại xe</button>
                <input type="search" placeholder="Tìm tên loại hoặc hãng" aria-label="Tìm loại xe"
                    value={query} onChange={e => setQuery(e.target.value)} />
            </div>
            {notice && <p role="status">{notice}</p>}
            <section className="st-card st-wide">
                <Table headings={['Tên loại', 'Hãng', 'Dung tích', 'Giá / ngày', 'Số xe']}>
                    {rows.map(t => <tr key={t.id} className={edit?.id === t.id ? 'st-picked' : ''}>
                        <td><button className="st-link" onClick={() => open(t)}>{t.name}</button></td>
                        <td>{t.brand}</td><td>{t.cc} cc</td><td>{money(t.dailyPrice)}</td>
                        <td>{fleet.bikes.filter(b => b.typeId === t.id).length}</td>
                    </tr>)}
                </Table>
            </section>
            <small>Chọn tên loại xe để chỉnh sửa.</small>
        </div>
        {edit && <form key={edit.id || 'new'} className="st-card st-form" onSubmit={submit}>
            <div className="st-between">
                <h2>{edit.id ? 'Chỉnh sửa' : 'Thêm'} loại xe</h2>
                <button type="button" aria-label="Đóng" onClick={() => open(null)}><X size={18} /></button>
            </div>
            <label>Tên loại<input name="name" required maxLength={70} defaultValue={edit.name} /></label>
            <label>Hãng<input name="brand" required maxLength={30} defaultValue={edit.brand} /></label>
            <label>Kiểu xe<select name="type" defaultValue={edit.type}>
                <option>Xe số</option><option>Xe tay ga</option><option>Xe côn tay</option>
            </select></label>
            <label>Dung tích động cơ (cc)<input name="cc" type="number" required min="1" max="9999" defaultValue={edit.cc} /></label>
            <label>Giá theo ngày (đ)<input name="dailyPrice" type="number" required min="1" max="99999999" defaultValue={edit.dailyPrice} /></label>
            <label>Mô tả<textarea name="description" rows="3" maxLength={500} defaultValue={edit.description} /></label>
            <p className="st-tip">Giá mới áp dụng cho lần đặt sau. Đơn đã đặt giữ nguyên giá.</p>
            {error && <p role="alert">{error}</p>}
            <div className="st-actions">
                <button type="button" onClick={() => open(null)}>Hủy</button>
                <button className="st-primary">Lưu thay đổi</button>
            </div>
        </form>}
    </div>
}
