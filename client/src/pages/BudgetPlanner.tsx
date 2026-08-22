import { useState } from 'react';
import { Plus, Trash2, PiggyBank, AlertCircle, CheckCircle2, Edit3, X } from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import ProgressBar from '../components/ui/ProgressBar';
import Modal from '../components/ui/Modal';
import { useApp } from '../context/AppContext';
import type { BudgetItem } from '../context/AppContext';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, LineChart, Line
} from 'recharts';

const COLORS = ['#c8860a', '#6b8f71', '#c9848f', '#60a5fa', '#a78bfa', '#f472b6'];
const CHART_STYLE = {
  contentStyle: { background: 'var(--bg-elevated)', border: '1px solid var(--border-medium)', borderRadius: 10, color: 'var(--text-primary)', fontSize: 12 },
};

const spendingTrend = [
  { month: 'Oct', planned: 800, actual: 750 },
  { month: 'Nov', planned: 1200, actual: 1100 },
  { month: 'Dec', planned: 1800, actual: 1950 },
  { month: 'Jan', planned: 2200, actual: 2420 },
];

export default function BudgetPlanner() {
  const { budgetItems, addBudgetItem, removeBudgetItem, totalBudget, setTotalBudget } = useApp();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editBudget, setEditBudget] = useState(false);
  const [newBudget, setNewBudget] = useState(totalBudget.toString());
  const [form, setForm] = useState<Partial<BudgetItem>>({ name: '', category: 'Furniture', amount: 0 });

  const spent = budgetItems.reduce((s, i) => s + (i.actual ?? i.amount), 0);
  const planned = budgetItems.reduce((s, i) => s + i.amount, 0);
  const remaining = totalBudget - spent;
  const pct = Math.min(100, (spent / totalBudget) * 100);

  const byCategory = Object.entries(
    budgetItems.reduce<Record<string, { planned: number; actual: number }>>((acc, item) => {
      if (!acc[item.category]) acc[item.category] = { planned: 0, actual: 0 };
      acc[item.category].planned += item.amount;
      acc[item.category].actual += item.actual ?? item.amount;
      return acc;
    }, {})
  ).map(([name, vals]) => ({ name, ...vals }));

  const pieData = byCategory.map(b => ({ name: b.name, value: b.actual }));

  const health = pct < 70 ? 'on-track' : pct < 90 ? 'watch' : 'over';
  const healthMap = { 'on-track': { label: 'On Track', variant: 'success', icon: CheckCircle2, color: '#6b8f71' }, 'watch': { label: 'Watch', variant: 'warning', icon: AlertCircle, color: '#f59e0b' }, 'over': { label: 'Over Budget', variant: 'danger', icon: AlertCircle, color: '#ef4444' } } as const;
  const h = healthMap[health];
  const HealthIcon = h.icon;

  function handleAdd() {
    if (!form.name || !form.amount) return;
    addBudgetItem({ id: `b-${Date.now()}`, name: form.name!, category: form.category!, amount: +form.amount! });
    setForm({ name: '', category: 'Furniture', amount: 0 });
    setShowAddModal(false);
  }

  function handleSaveBudget() {
    setTotalBudget(+newBudget || totalBudget);
    setEditBudget(false);
  }

  const categories = ['Furniture', 'Lighting', 'Decor', 'Flooring', 'Paint', 'Other'];

  return (
    <PageLayout>
      <div className="budget-page">
        <div className="container">
          {/* Header */}
          <div className="budget-header">
            <div>
              <p className="section-label"><PiggyBank size={13} /> Budget Planner</p>
              <h1>Track Your Renovation</h1>
              <p style={{ color: 'var(--text-muted)', marginTop: 8 }}>Monitor spending and stay on budget for your dream home.</p>
            </div>
            <button className="add-item-btn" onClick={() => setShowAddModal(true)} id="budget-add-btn">
              <Plus size={18} /> Add Item
            </button>
          </div>

          {/* Summary Cards */}
          <div className="budget-summary">
            <Card padding="md" className="summary-card">
              <p className="summary-label">Total Budget</p>
              {editBudget ? (
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 4 }}>
                  <input
                    type="number" value={newBudget}
                    onChange={e => setNewBudget(e.target.value)}
                    style={{ width: 120, padding: '6px 10px', fontWeight: 700, fontSize: 'var(--text-xl)' }}
                    id="budget-total-input"
                  />
                  <button className="icon-btn icon-btn-gold" onClick={handleSaveBudget}><CheckCircle2 size={18} /></button>
                  <button className="icon-btn" onClick={() => setEditBudget(false)}><X size={16} /></button>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <p className="summary-value">${totalBudget.toLocaleString()}</p>
                  <button className="icon-btn" onClick={() => setEditBudget(true)} id="budget-edit-total"><Edit3 size={14} /></button>
                </div>
              )}
            </Card>

            <Card padding="md" className="summary-card">
              <p className="summary-label">Total Spent</p>
              <p className="summary-value" style={{ color: pct > 90 ? '#ef4444' : 'var(--text-primary)' }}>
                ${spent.toLocaleString()}
              </p>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 4 }}>of ${planned.toLocaleString()} planned</p>
            </Card>

            <Card padding="md" className="summary-card">
              <p className="summary-label">Remaining</p>
              <p className="summary-value" style={{ color: remaining < 0 ? '#ef4444' : '#6b8f71' }}>
                {remaining < 0 ? '-' : ''}${Math.abs(remaining).toLocaleString()}
              </p>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 4 }}>{remaining < 0 ? 'over budget' : 'available'}</p>
            </Card>

            <Card padding="md" className="summary-card">
              <p className="summary-label">Budget Health</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                <HealthIcon size={20} style={{ color: h.color }} />
                <p className="summary-value" style={{ color: h.color, fontSize: 'var(--text-xl)' }}>{h.label}</p>
              </div>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 4 }}>{Math.round(pct)}% utilised</p>
            </Card>
          </div>

          {/* Progress */}
          <Card padding="md" className="budget-progress-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h4>Overall Budget Progress</h4>
              <Badge label={`${Math.round(pct)}%`} variant={health === 'on-track' ? 'success' : health === 'watch' ? 'warning' : 'gold'} size="md" />
            </div>
            <ProgressBar value={pct} showValue={false} color={pct > 90 ? 'red' : pct > 70 ? 'gold' : 'green'} height={12} />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>$0</span>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Budget: ${totalBudget.toLocaleString()}</span>
            </div>
          </Card>

          <div className="budget-charts-grid">
            {/* Pie Chart */}
            <Card padding="md">
              <h4 style={{ marginBottom: 20 }}>Spending by Category</h4>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={85} innerRadius={50} paddingAngle={3}>
                    {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip {...CHART_STYLE} formatter={(v: any) => [`$${v}`, '']} />
                </PieChart>
              </ResponsiveContainer>
              <div className="pie-legend">
                {pieData.map((d, i) => (
                  <div key={d.name} className="pie-legend-item">
                    <span className="pie-dot" style={{ background: COLORS[i % COLORS.length] }} />
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', flex: 1 }}>{d.name}</span>
                    <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700 }}>${d.value}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Bar Chart */}
            <Card padding="md">
              <h4 style={{ marginBottom: 20 }}>Planned vs. Actual by Category</h4>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={byCategory} barSize={14}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                  <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip {...CHART_STYLE} formatter={(v: any) => [`$${v}`, '']} />
                  <Legend wrapperStyle={{ fontSize: 12, color: 'var(--text-secondary)' }} />
                  <Bar dataKey="planned" name="Planned" fill="#c8860a" radius={[4, 4, 0, 0]} opacity={0.6} />
                  <Bar dataKey="actual" name="Actual" fill="#6b8f71" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            {/* Line Chart */}
            <Card padding="md" style={{ gridColumn: '1 / -1' }}>
              <h4 style={{ marginBottom: 20 }}>Monthly Spending Trend</h4>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={spendingTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                  <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip {...CHART_STYLE} formatter={(v: any) => [`$${v}`, '']} />
                  <Legend wrapperStyle={{ fontSize: 12, color: 'var(--text-secondary)' }} />
                  <Line type="monotone" dataKey="planned" name="Planned" stroke="#c8860a" strokeWidth={2} dot={{ fill: '#c8860a', r: 4 }} />
                  <Line type="monotone" dataKey="actual" name="Actual" stroke="#60a5fa" strokeWidth={2} dot={{ fill: '#60a5fa', r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Items Table */}
          <Card padding="none" className="items-table-card">
            <div className="items-table-header">
              <h4>Budget Items</h4>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>{budgetItems.length} items</span>
            </div>
            <div className="items-table">
              <div className="items-table-head">
                <span>Item</span><span>Category</span><span>Planned</span><span>Actual</span><span>Diff</span><span></span>
              </div>
              {budgetItems.map(item => {
                const actual = item.actual ?? item.amount;
                const diff = actual - item.amount;
                return (
                  <div key={item.id} className="items-table-row" id={`budget-row-${item.id}`}>
                    <span className="item-name">{item.name}</span>
                    <span><Badge label={item.category} variant="default" size="sm" /></span>
                    <span style={{ fontWeight: 600 }}>${item.amount.toLocaleString()}</span>
                    <span style={{ fontWeight: 600 }}>${actual.toLocaleString()}</span>
                    <span style={{ color: diff > 0 ? '#ef4444' : '#6b8f71', fontWeight: 700 }}>
                      {diff > 0 ? '+' : ''}{diff}
                    </span>
                    <button className="icon-btn icon-btn-danger" onClick={() => removeBudgetItem(item.id)} id={`remove-${item.id}`}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>

      {/* Add Item Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add Budget Item" maxWidth={480}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label className="form-label">Item Name</label>
            <input className="form-input" placeholder="e.g. Velvet Sofa" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} id="add-item-name" />
          </div>
          <div>
            <label className="form-label">Category</label>
            <select className="form-input" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} id="add-item-category">
              {categories.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="form-label">Planned Amount ($)</label>
            <input type="number" className="form-input" placeholder="0" value={form.amount || ''} onChange={e => setForm(f => ({ ...f, amount: +e.target.value }))} id="add-item-amount" />
          </div>
          <button className="add-item-btn" onClick={handleAdd} id="add-item-submit" style={{ width: '100%', justifyContent: 'center' }}>
            <Plus size={16} /> Add to Budget
          </button>
        </div>
      </Modal>

      <style>{`
        .budget-page { padding: 40px 0 80px; }
        .budget-header { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 32px; gap: 16px; flex-wrap: wrap; }
        .add-item-btn {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--gradient-gold); color: #1a1000;
          font-weight: 700; font-size: var(--text-sm);
          padding: 12px 22px; border-radius: var(--radius-lg);
          border: none; cursor: pointer; transition: all var(--transition-base);
          box-shadow: var(--shadow-gold); white-space: nowrap;
        }
        .add-item-btn:hover { transform: translateY(-1px); filter: brightness(1.08); }
        .budget-summary { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px; }
        .summary-card {}
        .summary-label { font-size: var(--text-xs); font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-muted); margin-bottom: 6px; }
        .summary-value { font-size: var(--text-2xl); font-weight: 800; color: var(--text-primary); font-family: var(--font-display); }
        .budget-progress-card { margin-bottom: 24px; }
        .budget-charts-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-bottom: 28px; }
        .pie-legend { display: flex; flex-direction: column; gap: 8px; margin-top: 16px; }
        .pie-legend-item { display: flex; align-items: center; gap: 8px; }
        .pie-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .items-table-card { overflow: hidden; margin-bottom: 40px; }
        .items-table-header { display: flex; align-items: center; justify-content: space-between; padding: 20px 24px; border-bottom: 1px solid var(--border-subtle); }
        .items-table-head {
          display: grid; grid-template-columns: 2fr 1fr 1fr 1fr 1fr 40px;
          padding: 12px 24px; background: var(--bg-tertiary);
          font-size: var(--text-xs); font-weight: 700; text-transform: uppercase;
          letter-spacing: 0.06em; color: var(--text-muted);
        }
        .items-table-row {
          display: grid; grid-template-columns: 2fr 1fr 1fr 1fr 1fr 40px;
          padding: 14px 24px; align-items: center;
          border-bottom: 1px solid var(--border-subtle);
          transition: background var(--transition-fast);
        }
        .items-table-row:hover { background: var(--bg-tertiary); }
        .items-table-row:last-child { border-bottom: none; }
        .item-name { font-weight: 600; font-size: var(--text-sm); color: var(--text-primary); }
        .icon-btn {
          background: var(--bg-tertiary); border: 1px solid var(--border-subtle);
          color: var(--text-muted); border-radius: var(--radius-sm);
          width: 30px; height: 30px; display: flex; align-items: center; justify-content: center;
          cursor: pointer; transition: all var(--transition-fast);
        }
        .icon-btn:hover { color: var(--text-primary); border-color: var(--border-medium); }
        .icon-btn-gold { color: var(--gold-400); border-color: var(--border-gold); }
        .icon-btn-gold:hover { background: rgba(232,169,16,0.1); }
        .icon-btn-danger:hover { border-color: #ef4444; color: #ef4444; background: rgba(239,68,68,0.1); }
        .form-label { display: block; font-size: var(--text-sm); font-weight: 600; color: var(--text-secondary); margin-bottom: 6px; }
        .form-input { width: 100%; padding: 10px 14px; background: var(--bg-tertiary); border: 1px solid var(--border-medium); border-radius: var(--radius-md); color: var(--text-primary); font-size: var(--text-sm); }
        @media (max-width: 1024px) { .budget-summary { grid-template-columns: repeat(2, 1fr); } .budget-charts-grid { grid-template-columns: 1fr; } }
        @media (max-width: 640px) { .items-table-head, .items-table-row { grid-template-columns: 2fr 1fr 1fr 36px; } .items-table-head span:nth-child(4), .items-table-head span:nth-child(5), .items-table-row span:nth-child(4), .items-table-row span:nth-child(5) { display: none; } }
      `}</style>
    </PageLayout>
  );
}
