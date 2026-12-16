import { useState } from 'react'
import { Link, useNavigate, useOutletContext, useParams, useSearchParams } from 'react-router'
import { Plus } from 'lucide-react'
import { money, dateLabel } from './data'
import { saveVehicleApi } from '../../services/staffApi'
import { Badge, Title, Table } from './Parts'

const list = '/nhan-vien/doi-xe'

export default function VehicleEditor() {
    const { code } = useParams()
    const [params] = useSearchParams()
    const readOnly = params.get('xem') === '1'
    const go = useNavigate()
    const { fleet, orders, setFleet } = useOutletContext()
    const bike = fleet.bikes.find(b => b.code === code)
    const [typeId, setTypeId] = useState(bike?.typeId ?? fleet.types[0].id)
    const model = fleet.types.find(t => t.id === typeId)
    const [photos, setPhotos] = useState(bike?.photos || [])
    const [selected, select] = useState(0)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const history = orders.filter(o => o.code === code).reverse().slice(0, 5)
    if (code && !bike) return <Link to={list}>Không tìm thấy xe. Về đội xe →</Link>

    function addPhoto(e) {
        const file = e.target.files[0]
        e.target.value = ''
        if (!file) return
        if (!['image/jpeg', 'image/png'].includes(file.type) || file.size > 512000) {
            setError('Chọn một ảnh JPG hoặc PNG tối đa 500 KB.')
            return
        }
        setLoading(true)
        setError('')
        const reader = new FileReader()
        reader.onload = () => {
            setPhotos(old => [...old, reader.result])
            select(photos.length)
        }
        reader.onerror = () => setError('Không đọc được ảnh.')
        reader.onloadend = () => setLoading(false)
        reader.readAsDataURL(file)
    }

    async function submit(e) {

        e.preventDefault()

        if (readOnly || loading) return

        const fields = Object.fromEntries(
            new FormData(e.currentTarget)
        )

        if (!photos.length) {
            return setError('Vui lòng thêm ít nhất một ảnh xe.')
        }

        setLoading(true)
        setError('')

        try {

            const updatedFleet = await saveVehicleApi({

                code: fields.code.trim().toUpperCase(),

                plate: fields.plate.trim().toUpperCase(),

                typeId: Number(typeId),

                km: Number(fields.km),

                status: fields.status,

                note: fields.note.trim(),

                photos

            }, code)

            setFleet(updatedFleet)

            go(list)

        } catch (err) {

            setError(err.message)

        } finally {

            setLoading(false)
        }
    }

    return <form onSubmit={submit}>
        <Title title={readOnly ? 'Chi tiết xe' : bike ? 'Chỉnh sửa xe' : 'Thêm xe'}
            subtitle={bike ? bike.code + ' · ' + bike.plate : 'Mỗi xe có một mã và một biển số riêng.'}>
            <div className="st-actions">
                <Link className="st-btn" to={list}>{readOnly ? 'Về đội xe' : 'Hủy'}</Link>
                {readOnly ? <Link className="st-btn st-primary" to={list + '/' + code}>Chỉnh sửa</Link>
                    : <button className="st-primary" disabled={loading}>Lưu thay đổi</button>}
            </div>
        </Title>
        {error && <p role="alert">{error}</p>}
        <div className="st-columns">
            <section className="st-card">
                <h2>Thông tin xe</h2>
                <fieldset disabled={readOnly} className="st-form">
                    <div className="st-pair">
                        <label>Mã xe<input required name="code" placeholder="XE-025" readOnly={!!bike} defaultValue={code} /></label>
                        <label>Biển số<input name="plate" required maxLength={18} defaultValue={bike?.plate} /></label>
                    </div>
                    <label>Loại xe<select value={typeId} onChange={e => setTypeId(e.target.value)}>
                        {fleet.types.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                    </select></label>
                    <div className="st-summary">
                        <div>Hãng<b>{model.brand}</b></div><div>Dung tích<b>{model.cc} cc</b></div>
                        <div>Giá / ngày<b>{money(model.dailyPrice)}</b></div>
                    </div>
                    <small>Giá thuê được quản lý tại <Link className="st-text" to="/nhan-vien/loai-xe">Loại xe</Link>.</small>
                    <div className="st-pair">
                        <label>Số km hiện tại<input type="number" name="km" required min={bike?.km ?? 0} defaultValue={bike?.km ?? 0} /></label>
                        <label>Trạng thái khai thác<select name="status" defaultValue={bike?.maintenance ? 'service' : 'ready'}>
                            <option value="ready">Đang khai thác</option><option value="service">Bảo dưỡng</option>
                        </select></label>
                    </div>
                    <label>Ghi chú nội bộ<textarea name="note" rows="3" maxLength={400} defaultValue={bike?.note} /></label>
                </fieldset>
            </section>
            <section className="st-card">
                <h2>Hình ảnh xe</h2>
                {photos.length ? <img className="st-hero" alt={model.name} src={photos[selected]} />
                    : <p className="st-empty">Thêm ảnh xe trước khi lưu.</p>}
                <div className="st-photos">
                    {photos.map((p, i) => <button type="button" key={i} aria-label={'Xem ảnh ' + (i + 1)}
                        aria-pressed={i === selected} onClick={() => select(i)}><img alt="" src={p} /></button>)}
                    {!readOnly && photos.length < 5 && <label className="st-btn"><Plus size={16} />Thêm ảnh
                        <input type="file" accept="image/png,image/jpeg" disabled={loading} onChange={addPhoto} />
                    </label>}
                </div>
                {!readOnly && <>
                    <small>Ảnh đầu làm bìa · JPG hoặc PNG, tối đa 500 KB mỗi ảnh.</small>
                    {!!photos.length && <div className="st-actions">
                        <button type="button" disabled={!selected || loading} onClick={() => {
                            setPhotos([photos[selected], ...photos.filter((_, i) => i !== selected)])
                            select(0)
                        }}>Đặt làm bìa</button>
                        <button type="button" disabled={loading} onClick={() => {
                            setPhotos(photos.filter((_, i) => i !== selected))
                            select(0)
                        }}>Bỏ ảnh này</button>
                    </div>}
                </>}
            </section>
        </div>
        {bike && <section className="st-card">
            <h2>Lịch thuê gần nhất</h2>
            <Table headings={['Mã hợp đồng', 'Khách hàng', 'Nhận xe', 'Trả xe', 'Thành tiền', 'Trạng thái']}>
                {history.map(o => <tr key={o.id}>
                    <td><Link className="st-text" to={'/nhan-vien/hop-dong/' + o.id}>{o.id}</Link></td>
                    <td>{o.renterName}</td><td>{dateLabel(o.pickup)}</td><td>{dateLabel(o.dropoff)}</td>
                    <td>{money(o.total)}</td><td><Badge status={o.status} /></td>
                </tr>)}
            </Table>
        </section>}
    </form>
}
