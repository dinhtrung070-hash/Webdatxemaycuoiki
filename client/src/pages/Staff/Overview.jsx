import { useState } from 'react'
import { Link, useOutletContext } from 'react-router'
import { Motorbike, Wrench, FileText, Plus, ChartColumn, ChevronRight, Clock3 } from 'lucide-react'
import { day } from './data'
import { Stats, Table, Title } from './Parts'

export default function Overview() {
    const { bikes, orders } = useOutletContext()
    const [today] = useState(() => day())
    const [date, setDate] = useState(today)
    const [field, select] = useState('pickup')
    const maintenance = bikes.filter(b => b.maintenance)
    const upcoming = orders.filter(o => o.status === 'pending').sort((a,b) => a.pickup.localeCompare(b.pickup))
    const active = orders.filter(o => o.status === 'active')
    const schedule = key => [...upcoming, ...active]
        .filter(o => o[key].slice(0,10) === date && (key === 'dropoff' || o.status === 'pending'))
        .sort((a,b) => a[key].localeCompare(b[key]))
    const attention = upcoming.filter(o => maintenance.some(b => b.code === o.code))
    const tabs = [['pickup','Nhận xe'], ['dropoff','Trả xe']]

    return <>
        <Title title="Tổng quan cửa hàng" subtitle={'Ngày ' + date.split('-').reverse().join('/')}>
            <input type="date" aria-label="Xem lịch ngày" value={date} onChange={e => setDate(e.target.value || today)}/>
        </Title>
        <Stats items={[
            [Motorbike, 'Tổng số xe', bikes.length, 'all'],
            [Motorbike, 'Đang khai thác', bikes.length - maintenance.length, 'ready'],
            [Wrench, 'Bảo dưỡng', maintenance.length, 'service'],
            [FileText, 'Hợp đồng đang thuê', active.length, 'active']
        ]}/>
        <div className="st-columns">
            <section className="st-card">
                <h2>Lịch nhận và trả {date === today ? 'hôm nay' : 'theo ngày'}</h2>
                <div className="st-tabs">{tabs.map(([key, label]) =>
                    <button key={key} aria-pressed={field === key} onClick={() => select(key)}>{label} ({schedule(key).length})</button>)}
                </div>
                <Table headings={['Giờ','Khách hàng','Xe','Mã thuê','Thao tác']} empty="Không có lịch vào ngày này.">
                    {schedule(field).map(o => <tr key={o.id}>
                        <td>{o[field].slice(11,16)}</td><td>{o.renterName}</td><td>{o.vehicleName}</td>
                        <td>{o.id}</td><td><Link className="st-btn st-primary" to={'hop-dong/' + o.id}>
                            {field === 'pickup' ? 'Bàn giao' : o.status === 'active' ? 'Nhận trả' : 'Xem'}
                        </Link></td>
                    </tr>)}
                </Table>
            </section>
            <section className="st-card">
                <h2>Cần chú ý</h2>
                <Link className="st-line" to="doi-xe?status=service">
                    <span className="st-icon st-service"><Wrench size={22}/></span>
                    <div><b>{maintenance.length} xe đang bảo dưỡng</b>
                        <small>{maintenance.map(b => b.code).join(', ') || 'Đội xe sẵn sàng'}</small></div>
                    <ChevronRight size={17}/>
                </Link>
                <Link className="st-line" to="hop-dong?status=pending">
                    <span className="st-icon st-ready"><Clock3 size={22}/></span>
                    <div><b>{upcoming.length} lượt chờ nhận xe</b>
                        {upcoming.slice(0,2).map(o => <small key={o.id}>{o.pickup.slice(5,10).split('-').reverse().join('/')} · {o.pickup.slice(11,16)} · {o.renterName}</small>)}</div>
                    <ChevronRight size={17}/>
                </Link>
                {attention.length > 0 && <p role="alert">Đơn chờ nhận có xe đang bảo dưỡng · {attention.map(o => o.id).join(', ')}</p>}
            </section>
            <section className="st-card">
                <h2>Xe đang bảo dưỡng</h2>
                <Table headings={['Mã xe','Loại xe','Tình trạng']} empty="Chưa có xe đang bảo dưỡng.">
                    {maintenance.map(b => <tr key={b.code}>
                        <td><Link className="st-text" to={'doi-xe/' + b.code}>{b.code}</Link></td>
                        <td>{b.name}</td><td><span className="st-badge st-service">Bảo dưỡng</span></td>
                    </tr>)}
                </Table>
            </section>
            <section className="st-card st-links">
                <h2>Truy cập nhanh</h2>
                <Link to="doi-xe/them"><Plus size={19}/>Thêm xe</Link>
                <Link to="hop-dong"><FileText size={19}/>Xem hợp đồng</Link>
                <Link to="bao-cao"><ChartColumn size={19}/>Mở báo cáo</Link>
            </section>
        </div>
    </>
}
