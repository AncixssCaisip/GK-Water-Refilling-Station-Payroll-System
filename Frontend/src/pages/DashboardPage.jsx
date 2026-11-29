import { useEffect, useState } from 'react';
import { api, peso } from '../api';

const SaleModal = ({ onClose, onDone }) => {
    const [quantity, setQuantity] = useState('')
    const [price,    setPrice]    = useState('')
    const [error,    setError]    = useState('')
    const total = (parseFloat(quantity) || 0) * (parseFloat(price) || 0)

    const save = async () => {
        if (!(parseFloat(quantity) > 0)) return setError('Enter a valid quantity.')
        if (!(parseFloat(price)    > 0)) return setError('Enter a valid price per gallon.')
        try {
            await api('/sales', 'POST', {
                item: `Water Refill`,
                quantity: parseFloat(quantity),
                price: parseFloat(price),
            })
            onDone()
            onClose()
        } catch (e) { setError(e.message) }
    }

    return (
        <div className="mask">
            <div className="card" role="dialog" aria-modal="true">
                <h3>Point of Sale</h3>
                <label htmlFor="qty">Quantity (gallons)</label>
                <input id="qty" type="number" min="1" step="1" placeholder=""
                    value={quantity} onChange={(e) => setQuantity(e.target.value)} autoFocus />
                <label htmlFor="price">Price per gallon (₱)</label>
                <input id="price" type="number" min="0" step="any" placeholder=""
                    value={price} onChange={(e) => setPrice(e.target.value)} />
                <label htmlFor="total">Total (auto)</label>
                <input id="total" readOnly value={total > 0 ? peso(total) : '—'} />
                <p className="err" role="alert">{error}</p>
                <div className="row">
                    <button className="btn ghost" onClick={onClose}>Cancel</button>
                    <button className="btn" onClick={save}>Save sale</button>
                </div>
            </div>
        </div>
    )
}

const DashboardPage = () => {
    const [data, setData] = useState(null);
    const [selling, setSelling] = useState(false);

    const load = () => api('/dashboard').then(setData).catch((e) => console.log(e.message));
    useEffect(() => { load(); }, []);

    if (!data) return <p className="empty">Loading dashboard...</p>;
    const max = Math.max(4, ...data.last5.map((d) => d.total));
    const stats = [
        ['Total employees', data.totalEmployees], ['Present today', data.presentToday],
        ['Total sales (this month)', peso(data.monthSales)], ['Total deduction', peso(data.totalDeduction)],
    ];

    return (
        <>
            <div className="stats">
                {stats.map(([label, value]) => <div key={label} className="card stat"><span>{label}</span><b>{value}</b></div>)}
            </div>
            <div className="bar"><button className="btn sky sm" onClick={() => setSelling(true)}>Point of Sale (POS)</button></div>
            <div className="two">
                <div className="card">
                    <b>Attendance overview</b><span style={{ color: 'var(--mu)', fontSize: 13 }}> · last 5 days</span>
                    <div className="chart" style={{ marginTop: 14 }}>
                        {data.last5.map((d) => {
                            const pct = max > 0 ? Math.max((d.total / max) * 100, d.total > 0 ? 15 : 0) : 0
                            return (
                                <div key={d.date}>
                                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--navy)' }}>{d.total}</span>
                                    <i style={{ height: `${pct}%`, minHeight: d.total > 0 ? '24px' : '4px', background: d.total > 0 ? 'var(--sky)' : '#d0dce8' }} title={`${d.total} present`} />
                                    <span>{d.date.slice(5)}</span>
                                </div>
                            )
                        })}
                    </div>
                </div>
                <div className="card">
                    <b>Recent notifications</b>
                    {data.notes.length
                        ? data.notes.map((n, i) => <div key={i} className="note">{n.message}<small>{n.created_at}</small></div>)
                        : <p className="empty">Nothing yet. Activity shows up here.</p>}
                </div>
            </div>
            {selling && <SaleModal onClose={() => setSelling(false)} onDone={load} />}
        </>
    )
}
export default DashboardPage;
