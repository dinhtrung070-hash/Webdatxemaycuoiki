import { saveInspection } from '../../services/staffApi'
import { useState } from 'react'
import { Link, useNavigate, useOutletContext, useParams, useSearchParams } from 'react-router'
import { labels, day, dateLabel, number, money, keyOf } from './data'
import { Badge, Pager, Table, Title } from './Parts'

const list = '/nhan-vien/hop-dong'

export function Contracts() {
    const { orders, bikes } = useOutletContext()
    const [params, setParams] = useSearchParams()
    const [page, setPage] = useState(1)
    const search = params.get('q') || ''
    const code = params.get('code')
    const from = params.get('from')
    const to = params.get('to')
    const status = params.get('status') || 'all'
    const invalid = from && to && from > to
    const rows = orders.filter(o => !invalid && (!code || code === o.code) &&
        (!from || o.dropoff.slice(0, 10) >= from) && (!to || o.pickup.slice(0, 10) <= to) &&
        keyOf(o.id + o.renterName + o.code).includes(keyOf(search))).reverse()
    const filter = value => rows.filter(o => value === 'all' || value === o.status)
    const results = filter(status)
    const current = Math.min(page, Math.ceil(results.length / 6) || 1)

    function change(name, value) {
        const next = new URLSearchParams(params)
        if (value) next.set(name, value)
        else next.delete(name)
        setParams(next, { replace: true })
        setPage(1)
    }

    return <>
        <Title title="Hợp đồng thuê" subtitle="Tra cứu lượt thuê và xử lý bàn giao, nhận trả" />
        <section className="st-card st-filters">
            <label>Mã thuê / khách hàng<input type="search" value={search} placeholder="Nhập mã hoặc tên khách" onChange={e => change('q', e.target.value)} /></label>
            <label>Xe<select value={code || ''} onChange={e => change('code', e.target.value)}>
                <option value="">Tất cả xe</option>
                {bikes.map(b => <option key={b.code} value={b.code}>{b.code} · {b.plate}</option>)}
            </select></label>
            <label>Từ ngày<input type="date" value={from || ''} onChange={e => change('from', e.target.value)} /></label>
            <label>Đến ngày<input type="date" value={to || ''} onChange={e => change('to', e.target.value)} /></label>
            <button onClick={() => { setParams({}); setPage(1) }}>Đặt lại</button>
        </section>
        {invalid && <p role="alert">Ngày kết thúc phải từ ngày bắt đầu trở đi.</p>}
        <div className="st-tabs">
            {Object.entries({ all: 'Tất cả', ...labels }).map(([key, label]) => <button key={key}
                onClick={() => change('status', key)} aria-pressed={key === status}>{label} ({filter(key).length})</button>)}
        </div>
        <section className="st-card st-wide">
            <Table headings={['Mã thuê', 'Khách hàng', 'Xe / biển số', 'Nhận – trả', 'Tổng tiền', 'Trạng thái', 'Thao tác']}>
                {results.slice((current - 1) * 6, current * 6).map(o => <tr key={o.id}>
                    <td><b>{o.id}</b></td><td>{o.renterName}</td>
                    <td>{o.vehicleName}<small>{o.plate || bikes.find(b => b.code === o.code)?.plate} · {o.code}</small></td>
                    <td>{dateLabel(o.pickup)}<small>{dateLabel(o.dropoff)}</small></td>
                    <td>{money(o.total)}</td><td><Badge status={o.status} /></td>
                    <td><Link className={'st-btn ' + (['active', 'pending'].includes(o.status) ? 'st-primary' : '')} to={o.id}>
                        {o.status === 'active' ? 'Nhận trả' : o.status === 'pending' ? 'Bàn giao' : 'Chi tiết'}
                    </Link></td>
                </tr>)}
            </Table>
            <Pager page={current} count={results.length} setPage={setPage} />
        </section>
    </>
}

export function Inspection() {
    const { id } = useParams()
    const { orders, bikes } = useOutletContext()
    const order = orders.find(o => o.id === id)
    const bike = bikes.find(b => b.code === order?.code)
    return order && bike ? <Record key={id + order.status} order={order} bike={bike} /> :
        <Link to={list}>Không tìm thấy hợp đồng hoặc xe. Về danh sách →</Link>
}

function Record({ order, bike }) {
    const [saving, setSaving] = useState(false)
    const go = useNavigate()
    const start = order.status === 'pending'
    const editable = start || order.status === 'active'
    const [now] = useState(() => new Date())
    const stamp = day(now) + 'T' + now.toTimeString().slice(0, 5)
    const [inspectionTime, setInspectionTime] = useState(stamp)

    // Tính số phút trả muộn
    const lateMinutes = !start && inspectionTime
        ? Math.max(
            0,
            (
                Date.parse(inspectionTime + ':00+07:00')
                - Date.parse(order.dropoff + ':00+07:00')
            ) / 60000
        )
        : 0

    // Làm tròn lên số giờ trả muộn
    const lateHours = Math.ceil(lateMinutes / 60)

    // Tính phụ phí
    const previewLateFee = lateHours * 50000

    // Tiền thuê ban đầu
    const baseTotal = Number(order.baseTotal ?? order.total)

    // Phụ phí trả muộn
    const finalLateFee = editable
        ? previewLateFee
        : Number(order.lateFee ?? 0)

    // Tổng thanh toán
    const finalTotal = baseTotal + finalLateFee
    const [km, setKm] = useState(String(bike.km))
    const [error, setError] = useState('')
    const title = !editable ? 'Chi tiết hợp đồng' : start ? 'Bàn giao xe' : 'Nhận trả xe'

    async function submit(e) {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        try {
            if (saving) return
            setSaving(true)
            await saveInspection(order.id, {
                kind: start ? 'handover' : 'return',
                km: Number(km), at: data.get('at'), condition: data.get('condition').trim(),
                maintenance: data.get('state') === 'service',
                checked: data.has('plate') && data.has('checked')
            })

            go(list, { replace: true })
        } catch (err) { setSaving(false); setError(err.message) }
    }

    return <>
        <Title title={title} subtitle={'Hợp đồng · ' + order.id}>
            <Badge status={order.status} />
        </Title>
        <div className="st-columns st-contract">
            <section className="st-card st-info">
                <div className="st-row">
                    <img className="st-picture" src={bike.image} alt="" />
                    <div><h2>{order.vehicleName}</h2>{order.code} · {order.plate || bike.plate}</div>
                </div>
                <p>Khách thuê <b>{order.renterName}</b></p>
                {order.phone && <p>Liên hệ <b>{order.phone}</b></p>}
                {order.license && <p>Giấy phép <b>{order.license}</b></p>}
                <p>Nhận xe <b>{dateLabel(order.pickup)}</b></p>
                <p>Trả xe <b>{dateLabel(order.dropoff)}</b></p>
                <p>Nhận tại <b>{order.location === 'rong-lang' ? 'Cửa hàng Rong' : order.location}</b></p>
                {order.note && <p>Ghi chú <b>{order.note}</b></p>}
                <p>Đơn giá đã đặt <b>{order.days} ngày × {money(order.dailyPrice)}</b></p>
                <p>
                    Tiền thuê ban đầu
                    <b>{money(baseTotal)}</b>
                </p>

                {!start && (editable || order.status === 'completed') && (
                    <>
                        <p>
                            Phụ phí trả muộn
                            <b style={{ color: '#c2410c' }}>
                                {money(finalLateFee)}
                            </b>
                        </p>

                        {editable && lateMinutes > 0 && (
                            <div className="st-tip">
                                <div>
                                    Trả muộn {Math.floor(lateMinutes / 60)} giờ{' '}
                                    {lateMinutes % 60} phút.
                                </div>

                                <div>
                                    Phụ phí: {lateHours} giờ × 50.000 đ
                                </div>
                            </div>
                        )}
                    </>
                )}

                <p className="st-price">
                    Tổng thanh toán
                    <b>{money(finalTotal)}</b>
                </p>
            </section>
            {editable && <form onSubmit={submit} className="st-card st-form">
                <h2>{start ? 'Ghi nhận khi bàn giao' : 'Ghi nhận khi trả'}</h2>
                {bike.maintenance && <p role="alert">Xe đang bảo dưỡng. Kiểm tra lại trước khi bàn giao.</p>}
                <label>{start ? 'Ngày giờ bàn giao' : 'Thời gian trả xe'}
                    <input
                        name="at"
                        type="datetime-local"
                        required
                        value={inspectionTime}
                        onChange={e => setInspectionTime(e.target.value)}
                    />
                </label>
                <div className="st-pair">
                    <label>{start ? 'Km hiện tại' : 'Km đầu kỳ'}<input readOnly value={number(order.out?.km ?? bike.km)} /></label>
                    <label>{start ? 'Số km đầu kỳ' : 'Số km cuối kỳ'}
                        <input type="number" value={km} min={bike.km} required onChange={e => setKm(e.target.value)} />
                    </label>
                </div>
                {!start && order.out && <p className="st-tip">Quãng đường · {number(Number(km) - order.out.km)} km</p>}
                <label>Tình trạng xe<textarea rows="3" maxLength={500} name="condition" required /></label>
                {!start && <label>Khai thác sau khi trả<select name="state">
                    <option value="ready">Tiếp tục khai thác</option><option value="service">Chuyển bảo dưỡng</option>
                </select></label>}
                <label className="st-check"><input type="checkbox" required name="plate" />Đã đối chiếu xe và biển số</label>
                <label className="st-check"><input type="checkbox" required name="checked" />Đã kiểm tra tình trạng cùng khách</label>
                {error && <p role="alert">{error}</p>}
                <button disabled={saving} className="st-primary">{saving ? "Đang lưu..." : start ? 'Xác nhận bàn giao' : 'Hoàn tất trả xe'}</button>
            </form>}
            <section className="st-card st-info">
                <h2>Lịch sử hợp đồng</h2>
                <p>Đặt xe <b>{dateLabel(order.createdAt)}</b></p>
                {[order.out, order.back].map((r, i) => r && <div className="st-event" key={i}>
                    <b>{i ? 'Đã trả xe' : 'Đã bàn giao'} · {dateLabel(r.at)}</b>
                    <small>{r.staff} · {number(r.km)} km</small>{r.condition}
                </div>)}
                {order.cancelledAt && <p>Đã hủy <b>{dateLabel(order.cancelledAt)}</b></p>}
            </section>
        </div>
        <Link className="st-btn" to={list}>← Về hợp đồng</Link>
    </>
}
