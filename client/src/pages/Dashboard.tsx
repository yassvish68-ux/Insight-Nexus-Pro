import { Link } from 'react-router-dom';
import { Wand2, Sofa, Palette, PiggyBank, TrendingUp, Heart, Sparkles, ArrowRight, Clock } from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { useApp } from '../context/AppContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#c8860a', '#6b8f71', '#c9848f', '#60a5fa', '#a78bfa'];

const quickActions = [
  { icon: Wand2, label: 'Design Studio', to: '/design-studio', color: '#c8860a', bg: 'rgba(200,134,10,0.12)' },
  { icon: Sofa, label: 'Browse Furniture', to: '/furniture', color: '#6b8f71', bg: 'rgba(107,143,113,0.12)' },
  { icon: Palette, label: 'Mood Board', to: '/mood-board', color: '#c9848f', bg: 'rgba(201,132,143,0.12)' },
  { icon: PiggyBank, label: 'Budget Planner', to: '/budget-planner', color: '#60a5fa', bg: 'rgba(96,165,250,0.12)' },
];

export default function Dashboard() {
  const { user, savedDesigns, wishlist, budgetItems, totalBudget } = useApp();

  const spent = budgetItems.reduce((s, i) => s + (i.actual ?? i.amount), 0);
  const budgetPct = Math.round((spent / totalBudget) * 100);

  const spendByCategory = Object.entries(
    budgetItems.reduce<Record<string, number>>((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + (item.actual ?? item.amount);
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const stats = [
    { label: 'Designs Created', value: savedDesigns.length, icon: Wand2, color: '#c8860a' },
    { label: 'Wishlist Items', value: wishlist.length, icon: Heart, color: '#c9848f' },
    { label: 'Budget Used', value: `${budgetPct}%`, icon: TrendingUp, color: '#6b8f71' },
    { label: 'Active Projects', value: 2, icon: Palette, color: '#60a5fa' },
  ];

  return (
    <PageLayout>
      <div className="dash-page">
        <div className="container">
          {/* ── Welcome Header ── */}
          <div className="dash-header">
            <div>
              <p className="dash-greeting">{greeting},</p>
              <h1 className="dash-name">{user.name} <span className="gradient-text">✦</span></h1>
              <p className="dash-style">Style Profile: <span style={{ color: 'var(--gold-300)', fontWeight: 600 }}>{user.styleProfile}</span></p>
            </div>
            <div className="dash-header-actions">
              <Link to="/onboarding" className="dash-retake-btn" id="dash-retake-quiz">
                <Sparkles size={14} /> Retake Style Quiz
              </Link>
              <Link to="/design-studio" className="dash-studio-btn" id="dash-studio-cta">
                <Wand2 size={16} /> New Design
              </Link>
            </div>
          </div>

          {/* ── Stats Row ── */}
          <div className="dash-stats">
            {stats.map(({ label, value, icon: Icon, color }) => (
              <Card key={label} className="stat-card" hover>
                <div className="stat-icon-wrap" style={{ background: `${color}20`, color }}>
                  <Icon size={20} />
                </div>
                <div>
                  <p className="stat-value">{value}</p>
                  <p className="stat-label">{label}</p>
                </div>
              </Card>
            ))}
          </div>

          <div className="dash-grid">
            {/* ── Recent Designs ── */}
            <div className="dash-col-main">
              <div className="dash-section-header">
                <h3>Recent Designs</h3>
                <Link to="/design-studio" className="dash-see-all">See all <ArrowRight size={14} /></Link>
              </div>
              <div className="designs-grid">
                {savedDesigns.map(design => (
                  <div key={design.id} className="design-card" id={`design-${design.id}`}>
                    <div className="design-img-wrap">
                      <img src={design.imageUrl} alt={design.name} className="design-img" />
                      <div className="design-overlay">
                        <Badge label={design.style} variant="gold" />
                      </div>
                    </div>
                    <div className="design-info">
                      <p className="design-name">{design.name}</p>
                      <p className="design-meta">
                        <Clock size={12} /> {design.roomType} · {design.createdAt}
                      </p>
                    </div>
                  </div>
                ))}
                <Link to="/design-studio" className="design-card design-card-new" id="dash-new-design">
                  <Wand2 size={28} style={{ color: 'var(--gold-400)', marginBottom: 10 }} />
                  <span>Create New Design</span>
                </Link>
              </div>
            </div>

            {/* ── Sidebar ── */}
            <div className="dash-col-side">
              {/* Budget Overview */}
              <Card padding="md">
                <h4 style={{ marginBottom: 20, fontFamily: 'var(--font-display)' }}>Budget Overview</h4>
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie data={spendByCategory} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} innerRadius={45} paddingAngle={3}>
                      {spendByCategory.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-medium)', borderRadius: 8, color: 'var(--text-primary)' }}
                      formatter={(v: any) => [`$${v}`, '']}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="budget-legend">
                  {spendByCategory.map(({ name, value }, i) => (
                    <div key={name} className="budget-legend-item">
                      <span className="budget-dot" style={{ background: COLORS[i % COLORS.length] }} />
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', flex: 1 }}>{name}</span>
                      <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}>${value}</span>
                    </div>
                  ))}
                </div>
                <div className="budget-total-row">
                  <span style={{ color: 'var(--text-muted)', fontSize: 'var(--text-sm)' }}>
                    ${spent.toLocaleString()} / ${totalBudget.toLocaleString()}
                  </span>
                  <Link to="/budget-planner" className="dash-see-all">Manage <ArrowRight size={12} /></Link>
                </div>
              </Card>

              {/* AI Suggestions */}
              <Card padding="md">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                  <Sparkles size={16} style={{ color: 'var(--gold-400)' }} />
                  <h4 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)' }}>AI For You</h4>
                </div>
                <div className="ai-suggestions">
                  {[
                    { tip: `Try adding a statement arc lamp to complement your ${user.styleProfile} aesthetic`, link: '/furniture' },
                    { tip: 'A textured bouclé throw can add warmth to your living room design', link: '/furniture' },
                    { tip: 'Your budget has room for decor upgrades — explore accent pieces', link: '/budget-planner' },
                  ].map(({ tip, link }, i) => (
                    <Link to={link} key={i} className="ai-suggestion-item">
                      <div className="ai-dot" />
                      <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{tip}</p>
                      <ArrowRight size={12} style={{ color: 'var(--gold-400)', flexShrink: 0 }} />
                    </Link>
                  ))}
                </div>
              </Card>

              {/* Quick Actions */}
              <Card padding="md">
                <h4 style={{ marginBottom: 16, fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)' }}>Quick Actions</h4>
                <div className="quick-actions">
                  {quickActions.map(({ icon: Icon, label, to, color, bg }) => (
                    <Link key={to} to={to} className="quick-action" id={`dash-quick-${label.toLowerCase().replace(/ /g, '-')}`}>
                      <div className="qa-icon" style={{ background: bg, color }}>
                        <Icon size={18} />
                      </div>
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', fontWeight: 500 }}>{label}</span>
                    </Link>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .dash-page { padding: 48px 0 80px; }
        .dash-header {
          display: flex; align-items: flex-start; justify-content: space-between;
          margin-bottom: 40px; flex-wrap: wrap; gap: 20px;
        }
        .dash-greeting { font-size: var(--text-lg); color: var(--text-muted); margin-bottom: 4px; }
        .dash-name { font-size: clamp(2rem, 3.5vw, 3rem); margin-bottom: 8px; }
        .dash-style { font-size: var(--text-sm); color: var(--text-muted); }
        .dash-header-actions { display: flex; gap: 12px; align-items: center; }
        .dash-retake-btn {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(232,169,16,0.1); border: 1px solid var(--border-gold);
          color: var(--gold-300); font-size: var(--text-sm); font-weight: 600;
          padding: 10px 18px; border-radius: var(--radius-md);
          text-decoration: none; transition: all var(--transition-fast);
        }
        .dash-retake-btn:hover { background: rgba(232,169,16,0.18); color: var(--gold-200); }
        .dash-studio-btn {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--gradient-gold); color: #1a1000;
          font-size: var(--text-sm); font-weight: 700;
          padding: 10px 20px; border-radius: var(--radius-md);
          text-decoration: none; transition: all var(--transition-fast);
        }
        .dash-studio-btn:hover { transform: translateY(-1px); box-shadow: var(--shadow-gold); }
        .dash-stats {
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 16px; margin-bottom: 32px;
        }
        .stat-card { display: flex; align-items: center; gap: 16px; }
        .stat-icon-wrap {
          width: 48px; height: 48px; border-radius: var(--radius-md);
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .stat-value { font-size: var(--text-2xl); font-weight: 700; color: var(--text-primary); font-family: var(--font-display); }
        .stat-label { font-size: var(--text-xs); color: var(--text-muted); margin-top: 2px; }
        .dash-grid { display: grid; grid-template-columns: 1fr 360px; gap: 24px; align-items: start; }
        .dash-col-main {}
        .dash-col-side { display: flex; flex-direction: column; gap: 20px; }
        .dash-section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
        .dash-see-all {
          display: inline-flex; align-items: center; gap: 4px;
          font-size: var(--text-sm); font-weight: 600; color: var(--gold-400);
          text-decoration: none; transition: gap var(--transition-fast);
        }
        .dash-see-all:hover { gap: 8px; color: var(--gold-300); }
        .designs-grid {
          display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px;
        }
        .design-card {
          background: var(--glass-bg); backdrop-filter: var(--glass-blur);
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-xl); overflow: hidden;
          transition: all var(--transition-base); cursor: pointer;
        }
        .design-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-xl); border-color: var(--border-gold); }
        .design-img-wrap { position: relative; aspect-ratio: 4/3; overflow: hidden; }
        .design-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }
        .design-card:hover .design-img { transform: scale(1.05); }
        .design-overlay {
          position: absolute; top: 10px; left: 10px;
        }
        .design-info { padding: 14px; }
        .design-name { font-weight: 600; font-size: var(--text-sm); color: var(--text-primary); margin-bottom: 4px; }
        .design-meta { display: flex; align-items: center; gap: 4px; font-size: 11px; color: var(--text-muted); }
        .design-card-new {
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          aspect-ratio: 1; text-decoration: none;
          border: 2px dashed var(--border-medium) !important;
          background: var(--bg-tertiary) !important;
          color: var(--text-muted); font-size: var(--text-sm); font-weight: 600;
          transition: all var(--transition-base);
        }
        .design-card-new:hover { border-color: var(--gold-400) !important; color: var(--gold-300); background: rgba(232,169,16,0.05) !important; transform: translateY(-2px); }
        .budget-legend { display: flex; flex-direction: column; gap: 8px; margin-top: 16px; }
        .budget-legend-item { display: flex; align-items: center; gap: 8px; }
        .budget-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .budget-total-row { display: flex; align-items: center; justify-content: space-between; margin-top: 16px; padding-top: 14px; border-top: 1px solid var(--border-subtle); }
        .ai-suggestions { display: flex; flex-direction: column; gap: 8px; }
        .ai-suggestion-item {
          display: flex; align-items: flex-start; gap: 10px;
          padding: 12px; border-radius: var(--radius-md);
          background: var(--bg-tertiary);
          border: 1px solid var(--border-subtle);
          text-decoration: none; transition: all var(--transition-fast);
        }
        .ai-suggestion-item:hover { border-color: var(--border-gold); background: var(--bg-elevated); }
        .ai-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--gold-400); flex-shrink: 0; margin-top: 4px; }
        .quick-actions { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
        .quick-action {
          display: flex; flex-direction: column; align-items: center; gap: 8px;
          padding: 12px 6px; border-radius: var(--radius-md);
          text-decoration: none; transition: all var(--transition-fast);
        }
        .quick-action:hover { background: var(--bg-tertiary); }
        .qa-icon { width: 40px; height: 40px; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; }

        @media (max-width: 1024px) {
          .dash-grid { grid-template-columns: 1fr; }
          .dash-stats { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .dash-stats { grid-template-columns: 1fr 1fr; }
          .designs-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </PageLayout>
  );
}
