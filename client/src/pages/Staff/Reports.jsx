import { useState } from 'react'
import { useOutletContext } from 'react-router'
import { CalendarCheck, Coins, CalendarDays } from 'lucide-react'
import { Title, Stats, Table } from './Parts'
import { day, money, labels, summarize } from './data'

export default function Reports() {
    const { orders } = useOutletContext()
    const [today] = useState(() => day())
    const [from, setFrom] = useState(today.slice(0,7) + '-01')
    const [to, setTo] = useState(today)
    const { rows, done, created } = summarize(orders, from, to)

    function month(value) {
        if (!value) return
        setFrom(value + '-01')
        const [y,m] = value.split('-').map(Number)
        setTo(day(new Date(y,m,0)))
    }

    return <>
        <Title title="Báo cáo cho thuê" subtitle="Theo dõi doanh thu và số ngày thuê của từng xe"/>
        <div className="st-filters">
            <label>Từ ngày<input type="date" value={from} onChange={e => setFrom(e.target.value)}/></label>
            <label>Đến ngày<input type="date" value={to} onChange={e => setTo(e.target.value)}/></label>
            <label>Chọn nhanh theo tháng<input key={from + to} type="month" onChange={e => month(e.target.value)}/></label>
            <button onClick={() => {setFrom(''); setTo('')}}>Toàn bộ</button>
        </div>
        {to && from > to ? <p role="alert">Khoảng ngày chưa hợp lệ.</p> : <>
            <Stats items={[[CalendarCheck,'Lượt thuê hoàn thành',done.count,'ready'],[Coins,'Doanh thu hoàn thành',money(done.total),'ready'],[CalendarDays,'Ngày thuê hoàn thành',done.days,'ready']]}/>
            <p className="st-caption">Tính theo thời điểm trả xe thực tế và giá trị hợp đồng đã chốt lúc đặt.</p>
            <section className="st-card st-wide">
                <h2>Theo từng xe</h2>
                <Table headings={['Xe','Biển số','Lượt hoàn thành','Ngày thuê','Đơn giá','Doanh thu']} empty="Chưa có lượt trả xe trong kỳ này.">
                    {rows.map(r => <tr key={r.code}><td>{r.name} · {r.code}</td><td>{r.plate}</td><td>{r.count}</td>
                        <td>{r.days}</td><td>{r.price}</td><td><b>{money(r.total)}</b></td></tr>)}
                </Table>
            </section>
            <section className="st-card">
                <h2>Lượt được tạo trong kỳ</h2>
                <div className="st-summary">
                    <div>Tổng số<b>{created.length}</b></div>
                    {Object.entries(labels).map(([k,label]) => <div key={k}>{label}<b>{created.filter(o => o.status === k).length}</b></div>)}
                </div>
                {orders.some(o => !o.createdAt) && <small>Đơn cũ thiếu ngày tạo được bỏ qua trong mục này.</small>}
            </section>
        </>}
    </>
}
