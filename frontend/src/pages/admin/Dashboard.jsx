import { useState, useEffect, useCallback } from 'react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import './dashboard.css';
import { formatPrice } from '../../utils/formatPrice';

const API = 'http://localhost:5000';

const STATUS_COLORS = ['#B7A99A', '#8C7B6B', '#D6CCC0', '#5C5248', '#E8DFD3'];

const STATUS_LABELS = {
  pending: { label: 'En attente', className: 'status-pending' },
  paid: { label: 'Payée', className: 'status-paid' },
  shipped: { label: 'Expédiée', className: 'status-shipped' },
  delivered: { label: 'Livrée', className: 'status-delivered' },
  cancelled: { label: 'Annulée', className: 'status-cancelled' },
};

function daysAgo(n) {
  return new Date(Date.now() - n * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function Dashboard() {
  const [start, setStart] = useState(daysAgo(30));
  const [end, setEnd] = useState(daysAgo(0));
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
const token = localStorage.getItem('her-studio-token');
      const res = await fetch(
        `${API}/api/admin/dashboard?start=${start}&end=${end}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (!res.ok) throw new Error('Impossible de charger les données');
      setData(await res.json());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [start, end]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) return <div className="dash-loading">Chargement du tableau de bord…</div>;
  if (error) return <div className="dash-error">{error}</div>;
  if (!data) return null;

  const { kpi, lowStock, salesByDay, topProducts, recentOrders, ordersByStatus } = data;

  return (
    <div className="dashboard">
      <div className="dash-header">
        <h1>Tableau de bord</h1>
        <div className="dash-dates">
          <label>
            Du
            <input type="date" value={start} onChange={(e) => setStart(e.target.value)} />
          </label>
          <label>
            au
            <input type="date" value={end} onChange={(e) => setEnd(e.target.value)} />
          </label>
        </div>
      </div>

      <div className="dash-kpis">
        <div className="kpi-card">
          <p className="kpi-label">Commandes aujourd'hui</p>
          <p className="kpi-value">{kpi.ordersToday}</p>
        </div>
        <div className="kpi-card">
          <p className="kpi-label">Commandes ce mois</p>
          <p className="kpi-value">{kpi.ordersMonth}</p>
        </div>
        <div className="kpi-card">
          <p className="kpi-label">Revenus (période)</p>
<p className="kpi-value">{formatPrice(kpi.revenue)}</p>
        </div>
        <div className="kpi-card">
          <p className="kpi-label">Produits en ligne</p>
          <p className="kpi-value">{kpi.products}</p>
        </div>
        <div className="kpi-card">
          <p className="kpi-label">Clients inscrits</p>
          <p className="kpi-value">{kpi.clients}</p>
        </div>
        <div className={`kpi-card ${kpi.lowStockCount > 0 ? 'kpi-alert' : ''}`}>
          <p className="kpi-label">Stock faible</p>
          <p className="kpi-value">{kpi.lowStockCount}</p>
        </div>
      </div>

      {lowStock.length > 0 && (
        <div className="low-stock-banner">
          Bientôt épuisés :{' '}
          {lowStock.map((p) => `${p.name} (${p.stock} restants)`).join(' · ')}
        </div>
      )}

      <div className="dash-grid">
        <div className="dash-card">
          <h2>Ventes par jour</h2>
          {salesByDay.length === 0 ? (
            <p className="dash-empty">Aucune vente sur cette période.</p>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={salesByDay}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E4DDD2" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 12, fill: '#8C7B6B' }}
                  tickFormatter={(d) => String(d).slice(5, 10)}
                />
                <YAxis tick={{ fontSize: 12, fill: '#8C7B6B' }} />
<Tooltip formatter={(v) => formatPrice(v)} />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  name="Revenus"
                  stroke="#8C7B6B"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="dash-card">
          <h2>Meilleures ventes</h2>
          {topProducts.length === 0 ? (
            <p className="dash-empty">Aucune vente sur cette période.</p>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={topProducts} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#E4DDD2" />
                <XAxis type="number" tick={{ fontSize: 12, fill: '#8C7B6B' }} />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={140}
                  tick={{ fontSize: 12, fill: '#5C5248' }}
                />
                <Tooltip />
                <Bar dataKey="sold" name="Unités vendues" fill="#B7A99A" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="dash-grid">
        <div className="dash-card">
          <h2>Dernières commandes</h2>
          {recentOrders.length === 0 ? (
            <p className="dash-empty">Aucune commande pour le moment.</p>
          ) : (
            <table className="orders-table">
              <thead>
                <tr>
                  <th>N°</th>
                  <th>Client</th>
                  <th>Montant</th>
                  <th>Statut</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((o) => {
                  const s = STATUS_LABELS[o.status] || { label: o.status, className: '' };
                  return (
                    <tr key={o.id}>
                      <td>#{o.id}</td>
                      <td>{o.customer}</td>
<td>{formatPrice(o.total)}</td>
                      <td>
                        <span className={`status-badge ${s.className}`}>{s.label}</span>
                      </td>
                      <td>{new Date(o.created_at).toLocaleDateString('fr-FR')}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        <div className="dash-card">
          <h2>Commandes par statut</h2>
          {ordersByStatus.length === 0 ? (
            <p className="dash-empty">Aucune commande pour le moment.</p>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={ordersByStatus}
                  dataKey="count"
                  nameKey="status"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label={(entry) => STATUS_LABELS[entry.status]?.label || entry.status}
                >
                  {ordersByStatus.map((_, i) => (
                    <Cell key={i} fill={STATUS_COLORS[i % STATUS_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend formatter={(value) => STATUS_LABELS[value]?.label || value} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;