import { ChevronLeft, ChevronRight } from 'lucide-react'
import { labels } from './data'

export function Title({ title, subtitle, children }) {
    return <div className="st-title st-between">
        <div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>
        {children}
    </div>
}

export function Badge({ status }) {
    const text = { ready: 'Đang khai thác', service: 'Bảo dưỡng', ...labels }
    return <span className={'st-badge st-' + status}>{text[status] || status}</span>
}

export function Stats({ items }) {
    return <div className="st-stats">
        {items.map(([Icon, label, value, tone]) => <div className="st-card st-row" key={label}>
            <span className={'st-icon st-' + tone}><Icon size={26}/></span>
            <div>{label}<strong>{value}</strong></div>
        </div>)}
    </div>
}

export function Table({ headings, children, empty = 'Không có dữ liệu phù hợp.' }) {
    return <div className="st-scroll">
        <table>
            <thead><tr>{headings.map(h => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>{children?.length ? children : <tr><td className="st-empty" colSpan={headings.length}>{empty}</td></tr>}</tbody>
        </table>
    </div>
}

export function Pager({ page, count, setPage, size = 6 }) {
    const pages = Math.max(1, Math.ceil(count / size))
    return <div className="st-between st-pager">
        <span>{count ? (page - 1) * size + 1 : 0}–{Math.min(count, page * size)} trong {count} kết quả</span>
        <div className="st-row">
            <button aria-label="Trang trước" disabled={page === 1} onClick={() => setPage(page - 1)}><ChevronLeft size={16}/></button>
            <b>{page} / {pages}</b>
            <button aria-label="Trang sau" disabled={page >= pages} onClick={() => setPage(page + 1)}><ChevronRight size={16}/></button>
        </div>
    </div>
}
