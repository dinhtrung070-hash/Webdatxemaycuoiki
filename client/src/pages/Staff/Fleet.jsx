import { useState } from 'react'
import { Link, useOutletContext, useSearchParams } from 'react-router'
import { Pencil, Eye, Plus } from 'lucide-react'
import { keyOf, number, day } from './data'
import { Badge, Pager, Table, Title } from './Parts'
import {
    updateVehicleStatusApi
} from '../../services/staffApi'
export default function Fleet() {
    const { fleet, bikes, orders, setFleet } = useOutletContext()

    const [updating, setUpdating] = useState(false)
    const [query, setQuery] = useSearchParams()
    const [page, setPage] = useState(1)
    const text = query.get('q') || ''
    const type = query.get('type') || ''
    const status = query.get('status') || ''
    const [today] = useState(() => day())
    const date = query.get('date') || today
    const start = new Date(date + 'T00:00')
    const end = new Date(start)
    end.setDate(end.getDate() + 1)
    // Chuyển trạng thái bảo dưỡng
    async function toggleMaintenance(bike) {

        if (updating) return

        const status = bike.maintenance
            ? 'ready'
            : 'service'

        const question = bike.maintenance
            ? `Đưa xe ${bike.code} trở lại khai thác?`
            : `Chuyển xe ${bike.code} sang bảo dưỡng?`

        if (!window.confirm(question)) return

        setUpdating(true)

        try {

            await updateVehicleStatusApi(
                bike.code,
                status
            )

            setFleet(prev => ({
                ...prev,

                bikes: prev.bikes.map(item =>

                    item.code === bike.code
                        ? {
                            ...item,
                            maintenance: status === 'service'
                        }
                        : item
                )
            }))

        } catch (error) {

            window.alert(error.message)

        } finally {

            setUpdating(false)
        }
    }
    function change(e) {
        const params = new URLSearchParams(query)
        const { name, value } = e.target
        if (value) params.set(name, value)
        else params.delete(name)
        setPage(1)
        setQuery(params, { replace: true })
    }

    const rows = bikes.filter(b =>
        (!type || b.typeId === type) && (!status || (b.maintenance ? 'service' : 'ready') === status) &&
        keyOf([b.code, b.plate, b.name].join(' ')).includes(keyOf(text)))
    const current = Math.min(page, Math.ceil(rows.length / 6) || 1)

    return <>
        <Title title="Đội xe" subtitle={bikes.length + ' xe · Quản lý thông tin và trạng thái khai thác'}>
            <Link className="st-btn st-primary" to="them"><Plus size={18} />Thêm xe</Link>
        </Title>
        <section className="st-card">
            <div className="st-filters">
                <input type="search" name="q" aria-label="Tìm xe" placeholder="Mã xe, tên hoặc biển số" value={text} onChange={change} />
                <select name="type" aria-label="Loại xe" value={type} onChange={change}>
                    <option value="">Tất cả loại xe</option>
                    {fleet.types.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
                <select name="status" aria-label="Trạng thái khai thác" value={status} onChange={change}>
                    <option value="">Mọi trạng thái</option>
                    <option value="ready">Đang khai thác</option>
                    <option value="service">Bảo dưỡng</option>
                </select>
                <input type="date" name="date" value={date} aria-label="Ngày xem lịch" onChange={change} />
            </div>
            <small>Xe có lịch khi một lượt đặt trùng với bất kỳ thời điểm nào trong ngày đã chọn.</small>
        </section>
        <section className="st-card st-wide">
            <Table headings={['Xe', 'Biển số', 'Loại xe', 'Km hiện tại', 'Khai thác', 'Lịch đã chọn', 'Thao tác']}>
                {rows.slice((current - 1) * 6, current * 6).map(b => <tr key={b.code}>
                    <td><div className="st-row"><img className="st-thumb" src={b.image} alt="" /><div>
                        <b>{b.code}</b><small>{b.name}</small></div></div></td>
                    <td>{b.plate}</td><td>{b.type} · {b.cc} cc</td><td>{number(b.km)} km</td>
                    <td>
                        <button
                            type="button"
                            className="st-btn"
                            disabled={updating}
                            onClick={() => toggleMaintenance(b)}
                            title="Nhấn để thay đổi trạng thái"
                        >
                            <Badge
                                status={b.maintenance ? 'service' : 'ready'}
                            />
                        </button>
                    </td>
                    <td>{b.maintenance ? 'Không nhận đặt' : orders.some(o => o.code === b.code && ['active','pending'].includes(o.status) && Date.parse(o.pickup) < +end && Date.parse(o.dropoff) > +start) ? 'Có lịch thuê' : 'Trống'}</td>
                    <td><div className="st-row">
                        <Link className="st-btn" aria-label={'Sửa ' + b.code} to={b.code}><Pencil size={16} /></Link>
                        <Link className="st-btn" aria-label={'Xem ' + b.code} to={b.code + '?xem=1'}><Eye size={17} /></Link>
                    </div></td>
                </tr>)}
            </Table>
            <Pager count={rows.length} page={current} setPage={setPage} />
        </section>
    </>
}
