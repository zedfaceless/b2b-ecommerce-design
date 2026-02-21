import { useState } from "react";

// ── Icon Components ──
const Icons = {
  Dashboard: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
  ),
  Funnel: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
  ),
  Wireframe: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
  ),
  Products: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
  ),
  Orders: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
  ),
  Customers: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  ),
  Flow: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
  ),
  Settings: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
  ),
  ArrowUp: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="18 15 12 9 6 15"/></svg>
  ),
  ArrowDown: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
  ),
  ChevronRight: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
  ),
};

// ══════════════════════════════════════════════════
//  DASHBOARD PAGE
// ══════════════════════════════════════════════════
function DashboardPage() {
  const metrics = [
    { label: "Monthly Revenue", value: "$482,930", change: "+12.5%", up: true, sub: "vs last month" },
    { label: "Active Accounts", value: "1,247", change: "+8.3%", up: true, sub: "B2B customers" },
    { label: "Avg Order Value", value: "$3,842", change: "+4.1%", up: true, sub: "per transaction" },
    { label: "Fulfillment Rate", value: "96.8%", change: "-0.4%", up: false, sub: "on-time delivery" },
  ];

  const recentOrders = [
    { id: "PO-4821", company: "Apex Manufacturing", amount: "$12,450", status: "Shipped", date: "Feb 21" },
    { id: "PO-4820", company: "Meridian Foods Co.", amount: "$8,290", status: "Processing", date: "Feb 20" },
    { id: "PO-4819", company: "Titan Industrial", amount: "$24,100", status: "Delivered", date: "Feb 19" },
    { id: "PO-4818", company: "BluePeak Supplies", amount: "$6,730", status: "Pending", date: "Feb 19" },
    { id: "PO-4817", company: "Cornerstone Corp", amount: "$15,880", status: "Shipped", date: "Feb 18" },
  ];

  const statusColor = { Shipped: "#3b82f6", Processing: "#f59e0b", Delivered: "#10b981", Pending: "#94a3b8" };

  const chartBars = [42, 58, 35, 72, 65, 80, 55, 90, 78, 62, 85, 95];
  const months = ["M", "A", "M", "J", "J", "A", "S", "O", "N", "D", "J", "F"];

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, fontFamily: "'Instrument Serif', Georgia, serif", color: "#0f172a", marginBottom: 4 }}>Dashboard</h1>
        <p style={{ fontSize: 13, color: "#94a3b8", letterSpacing: 0.5 }}>B2B Commerce Overview — February 2026</p>
      </div>

      {/* Metric Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
        {metrics.map((m, i) => (
          <div key={i} style={{
            background: "#fff", borderRadius: 14, padding: "22px 24px",
            border: "1px solid #f1f5f9", transition: "all 0.25s",
            cursor: "default", position: "relative", overflow: "hidden"
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.04)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "#f1f5f9"; e.currentTarget.style.boxShadow = "none"; }}
          >
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: "#94a3b8", marginBottom: 10 }}>{m.label}</div>
            <div style={{ fontSize: 30, fontWeight: 800, fontFamily: "'Instrument Serif', Georgia, serif", color: "#0f172a", lineHeight: 1, marginBottom: 8 }}>{m.value}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{
                display: "inline-flex", alignItems: "center", gap: 2,
                fontSize: 12, fontWeight: 700,
                color: m.up ? "#10b981" : "#ef4444",
                background: m.up ? "#ecfdf5" : "#fef2f2",
                padding: "2px 8px", borderRadius: 20
              }}>
                {m.up ? <Icons.ArrowUp /> : <Icons.ArrowDown />}
                {m.change}
              </span>
              <span style={{ fontSize: 11, color: "#cbd5e1" }}>{m.sub}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 20 }}>
        {/* Revenue Chart */}
        <div style={{ background: "#fff", borderRadius: 14, padding: 24, border: "1px solid #f1f5f9" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Revenue Trend</div>
              <div style={{ fontSize: 12, color: "#94a3b8" }}>Monthly B2B sales volume</div>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              {["12M", "6M", "3M"].map((p, i) => (
                <button key={p} style={{
                  padding: "4px 12px", borderRadius: 6, border: "1px solid #e2e8f0",
                  background: i === 0 ? "#0f172a" : "transparent", color: i === 0 ? "#fff" : "#94a3b8",
                  fontSize: 11, fontWeight: 600, cursor: "pointer"
                }}>{p}</button>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 160, paddingBottom: 24, position: "relative" }}>
            {chartBars.map((h, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <div style={{
                  width: "100%", height: `${h * 1.5}px`,
                  background: i === chartBars.length - 1 ? "linear-gradient(180deg, #3b82f6, #1d4ed8)" : "#f1f5f9",
                  borderRadius: 6, transition: "all 0.3s", cursor: "pointer"
                }}
                onMouseEnter={e => { if (i !== chartBars.length - 1) e.currentTarget.style.background = "#dbeafe"; }}
                onMouseLeave={e => { if (i !== chartBars.length - 1) e.currentTarget.style.background = "#f1f5f9"; }}
                />
                <span style={{ fontSize: 10, color: "#94a3b8", fontWeight: 600 }}>{months[i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Accounts */}
        <div style={{ background: "#fff", borderRadius: 14, padding: 24, border: "1px solid #f1f5f9" }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>Top Accounts</div>
          <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 20 }}>By revenue this quarter</div>
          {[
            { name: "Apex Manufacturing", rev: "$142K", pct: 85 },
            { name: "Titan Industrial", rev: "$118K", pct: 72 },
            { name: "Cornerstone Corp", rev: "$96K", pct: 58 },
            { name: "Meridian Foods", rev: "$84K", pct: 50 },
            { name: "BluePeak Supplies", rev: "$67K", pct: 40 },
          ].map((a, i) => (
            <div key={i} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#334155" }}>{a.name}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#0f172a" }}>{a.rev}</span>
              </div>
              <div style={{ height: 6, background: "#f1f5f9", borderRadius: 3, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${a.pct}%`, background: "linear-gradient(90deg, #3b82f6, #60a5fa)", borderRadius: 3, transition: "width 1s ease" }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Orders Table */}
      <div style={{ background: "#fff", borderRadius: 14, padding: 24, border: "1px solid #f1f5f9", marginTop: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Recent Purchase Orders</div>
            <div style={{ fontSize: 12, color: "#94a3b8" }}>Latest B2B transactions</div>
          </div>
          <button style={{ padding: "6px 16px", borderRadius: 6, border: "1px solid #e2e8f0", background: "transparent", fontSize: 12, fontWeight: 600, color: "#64748b", cursor: "pointer" }}>View All</button>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {["Order ID", "Company", "Amount", "Status", "Date"].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "8px 12px", fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: "#94a3b8", borderBottom: "1px solid #f1f5f9" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((o, i) => (
              <tr key={i} style={{ cursor: "pointer" }}
                onMouseEnter={e => e.currentTarget.style.background = "#fafbfc"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <td style={{ padding: "12px 12px", fontSize: 13, fontWeight: 700, color: "#3b82f6" }}>{o.id}</td>
                <td style={{ padding: "12px 12px", fontSize: 13, fontWeight: 500, color: "#334155" }}>{o.company}</td>
                <td style={{ padding: "12px 12px", fontSize: 13, fontWeight: 700, color: "#0f172a" }}>{o.amount}</td>
                <td style={{ padding: "12px 12px" }}>
                  <span style={{
                    fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20,
                    color: statusColor[o.status], background: statusColor[o.status] + "15"
                  }}>{o.status}</span>
                </td>
                <td style={{ padding: "12px 12px", fontSize: 12, color: "#94a3b8" }}>{o.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════
//  FUNNEL PAGE
// ══════════════════════════════════════════════════
function FunnelPage() {
  const stages = [
    { name: "Website Visitors", count: "12,400", pct: 100, color: "#e2e8f0", detail: "Organic, paid, referral traffic from target industries" },
    { name: "Account Signup", count: "2,480", pct: 68, color: "#bfdbfe", detail: "Company registration with business verification" },
    { name: "Catalog Browsing", count: "1,860", pct: 52, color: "#93c5fd", detail: "Active browsing of product catalog & pricing tiers" },
    { name: "Quote Request / Cart", count: "744", pct: 36, color: "#60a5fa", detail: "RFQ submitted or bulk items added to cart" },
    { name: "Purchase Order", count: "446", pct: 24, color: "#3b82f6", detail: "PO issued with NET-30/60 payment terms" },
    { name: "Repeat Buyer", count: "267", pct: 16, color: "#1d4ed8", detail: "Second+ purchase within 90 days" },
  ];

  const funnelMetrics = [
    { label: "Visitor → Signup", value: "20.0%", desc: "Conversion rate" },
    { label: "Signup → Browse", value: "75.0%", desc: "Activation rate" },
    { label: "Browse → RFQ", value: "40.0%", desc: "Intent rate" },
    { label: "RFQ → PO", value: "59.9%", desc: "Close rate" },
    { label: "PO → Repeat", value: "59.9%", desc: "Retention rate" },
    { label: "Full Funnel", value: "2.15%", desc: "Visitor → Repeat" },
  ];

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, fontFamily: "'Instrument Serif', Georgia, serif", color: "#0f172a", marginBottom: 4 }}>B2B Sales Funnel</h1>
        <p style={{ fontSize: 13, color: "#94a3b8", letterSpacing: 0.5 }}>Conversion pipeline from visitor to repeat buyer</p>
      </div>

      {/* Visual Funnel */}
      <div style={{ background: "#fff", borderRadius: 14, padding: 32, border: "1px solid #f1f5f9", marginBottom: 24 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 24 }}>Funnel Visualization</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, maxWidth: 700, margin: "0 auto" }}>
          {stages.map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div style={{ width: 140, textAlign: "right" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#334155" }}>{s.name}</div>
                <div style={{ fontSize: 11, color: "#94a3b8" }}>{s.count}</div>
              </div>
              <div style={{ flex: 1, position: "relative" }}>
                <div style={{
                  height: 40, borderRadius: 8,
                  background: `linear-gradient(90deg, ${s.color}, ${stages[Math.min(i + 1, stages.length - 1)].color})`,
                  width: `${s.pct}%`,
                  transition: "width 0.8s ease",
                  display: "flex", alignItems: "center", paddingLeft: 12,
                  minWidth: 60
                }}>
                  <span style={{ fontSize: 12, fontWeight: 800, color: i > 2 ? "#fff" : "#334155" }}>{s.pct}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stage-to-Stage Conversion Rates */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
        {funnelMetrics.map((m, i) => (
          <div key={i} style={{ background: "#fff", borderRadius: 14, padding: 20, border: "1px solid #f1f5f9", textAlign: "center" }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: "#94a3b8", marginBottom: 8 }}>{m.label}</div>
            <div style={{ fontSize: 28, fontWeight: 800, fontFamily: "'Instrument Serif', Georgia, serif", color: i === 5 ? "#3b82f6" : "#0f172a" }}>{m.value}</div>
            <div style={{ fontSize: 11, color: "#cbd5e1", marginTop: 4 }}>{m.desc}</div>
          </div>
        ))}
      </div>

      {/* Funnel Details */}
      <div style={{ background: "#fff", borderRadius: 14, padding: 24, border: "1px solid #f1f5f9" }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 20 }}>Stage Breakdown</div>
        {stages.map((s, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "flex-start", gap: 16, padding: "16px 0",
            borderBottom: i < stages.length - 1 ? "1px solid #f8fafc" : "none"
          }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8, background: s.color,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 13, fontWeight: 800, color: i > 3 ? "#fff" : "#334155", flexShrink: 0
            }}>{i + 1}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", marginBottom: 2 }}>{s.name}</div>
              <div style={{ fontSize: 12, color: "#94a3b8", lineHeight: 1.5 }}>{s.detail}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#0f172a" }}>{s.count}</div>
              <div style={{ fontSize: 11, color: "#94a3b8" }}>users</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════
//  WIREFRAME PAGE
// ══════════════════════════════════════════════════
const Wire = ({ label, children, style: s }) => (
  <div style={{ border: "2px dashed #d1d5db", borderRadius: 12, padding: 20, position: "relative", marginBottom: 20, background: "#fafbfc", ...s }}>
    <span style={{ position: "absolute", top: -10, left: 16, background: "#f8fafc", padding: "0 8px", fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#94a3b8" }}>{label}</span>
    {children}
  </div>
);

const WireLine = ({ w, h = 8, dark }) => (
  <div style={{ width: w, height: h, background: dark ? "#334155" : "#e2e8f0", borderRadius: 4 }} />
);

const WireBox = ({ w, h, label }) => (
  <div style={{
    width: w, height: h, background: "#e2e8f0", border: "1px dashed #cbd5e1", borderRadius: 8,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 10, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", color: "#94a3b8"
  }}>{label}</div>
);

function WireframePage() {
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, fontFamily: "'Instrument Serif', Georgia, serif", color: "#0f172a", marginBottom: 4 }}>Page Wireframes</h1>
        <p style={{ fontSize: 13, color: "#94a3b8", letterSpacing: 0.5 }}>Layout blueprints for each B2B portal page</p>
      </div>

      {/* Storefront Wireframe */}
      <div style={{ background: "#fff", borderRadius: 14, padding: 24, border: "1px solid #f1f5f9", marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
          <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#3b82f6", background: "#eff6ff", padding: "4px 10px", borderRadius: 4 }}>Page 01</span>
          <span style={{ fontSize: 15, fontWeight: 700, color: "#0f172a" }}>B2B Storefront / Catalog</span>
        </div>

        <Wire label="Header / Search">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <WireLine w={100} h={12} dark />
            <div style={{ width: 200, height: 32, background: "#f1f5f9", borderRadius: 6, border: "1px dashed #d1d5db" }} />
            <div style={{ display: "flex", gap: 12 }}>
              <WireLine w={50} />
              <WireLine w={50} />
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#e2e8f0" }} />
            </div>
          </div>
        </Wire>

        <Wire label="Category Filters + Product Grid">
          <div style={{ display: "flex", gap: 20 }}>
            <div style={{ width: 160, display: "flex", flexDirection: "column", gap: 8 }}>
              <WireLine w="100%" h={10} dark />
              {[1,2,3,4,5].map(i => <WireLine key={i} w="80%" />)}
              <div style={{ height: 8 }} />
              <WireLine w="100%" h={10} dark />
              {[1,2,3].map(i => <WireLine key={i} w="70%" />)}
            </div>
            <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
              {[1,2,3,4,5,6].map(i => (
                <div key={i} style={{ border: "1px dashed #d1d5db", borderRadius: 8, overflow: "hidden" }}>
                  <div style={{ height: 80, background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, color: "#d1d5db" }}>📦</div>
                  <div style={{ padding: 10, display: "flex", flexDirection: "column", gap: 4 }}>
                    <WireLine w="70%" h={8} dark />
                    <WireLine w="50%" />
                    <WireLine w="40%" h={6} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Wire>

        <div style={{ background: "#fffbeb", borderLeft: "3px solid #f59e0b", padding: "10px 14px", borderRadius: "0 6px 6px 0", fontSize: 12, color: "#92400e" }}>
          <strong style={{ display: "block", fontSize: 10, letterSpacing: 1, textTransform: "uppercase", marginBottom: 2 }}>UX Note</strong>
          Category sidebar with faceted filters (industry, price tier, MOQ). Product grid shows tiered pricing visible only to logged-in B2B accounts.
        </div>
      </div>

      {/* Product Detail Wireframe */}
      <div style={{ background: "#fff", borderRadius: 14, padding: 24, border: "1px solid #f1f5f9", marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
          <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#3b82f6", background: "#eff6ff", padding: "4px 10px", borderRadius: 4 }}>Page 02</span>
          <span style={{ fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Product Detail / Bulk Order</span>
        </div>

        <Wire label="Product Layout">
          <div style={{ display: "flex", gap: 28 }}>
            <WireBox w={220} h={180} label="Product Image" />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
              <WireLine w="60%" h={14} dark />
              <WireLine w="40%" h={8} />
              <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                {["1-49 units", "50-199", "200+"].map((t, i) => (
                  <div key={i} style={{ padding: "8px 14px", border: `2px ${i === 0 ? "solid #334155" : "dashed #d1d5db"}`, borderRadius: 6, fontSize: 10, fontWeight: 600, color: i === 0 ? "#0f172a" : "#94a3b8", letterSpacing: 0.5 }}>{t}</div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <div style={{ width: 80, height: 36, background: "#f1f5f9", borderRadius: 6, border: "1px dashed #d1d5db", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#94a3b8" }}>QTY</div>
                <div style={{ flex: 1, height: 36, background: "#0f172a", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: "#fff", letterSpacing: 2 }}>ADD TO CART</div>
                <div style={{ width: 100, height: 36, border: "2px solid #0f172a", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, letterSpacing: 1.5 }}>RFQ</div>
              </div>
            </div>
          </div>
        </Wire>

        <div style={{ background: "#fffbeb", borderLeft: "3px solid #f59e0b", padding: "10px 14px", borderRadius: "0 6px 6px 0", fontSize: 12, color: "#92400e" }}>
          <strong style={{ display: "block", fontSize: 10, letterSpacing: 1, textTransform: "uppercase", marginBottom: 2 }}>UX Note</strong>
          Tiered pricing visible by volume. Dual CTA: "Add to Cart" for standard orders, "Request Quote" for custom/bulk. Specs sheet downloadable as PDF.
        </div>
      </div>

      {/* Checkout Wireframe */}
      <div style={{ background: "#fff", borderRadius: 14, padding: 24, border: "1px solid #f1f5f9" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
          <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#3b82f6", background: "#eff6ff", padding: "4px 10px", borderRadius: 4 }}>Page 03</span>
          <span style={{ fontSize: 15, fontWeight: 700, color: "#0f172a" }}>B2B Checkout / PO Issuance</span>
        </div>

        <Wire label="Checkout Steps">
          <div style={{ display: "flex", gap: 4, marginBottom: 20 }}>
            {["Cart Review", "Shipping", "Payment Terms", "Confirm PO"].map((step, i) => (
              <div key={i} style={{
                flex: 1, padding: "10px 8px", textAlign: "center", borderRadius: 6,
                background: i === 0 ? "#0f172a" : "#f1f5f9",
                color: i === 0 ? "#fff" : "#94a3b8",
                fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase"
              }}>{step}</div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 24 }}>
            <div style={{ flex: 1.5, display: "flex", flexDirection: "column", gap: 8 }}>
              {[1,2,3].map(i => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: 10, border: "1px dashed #e2e8f0", borderRadius: 8 }}>
                  <div style={{ width: 40, height: 40, background: "#f1f5f9", borderRadius: 6 }} />
                  <div style={{ flex: 1 }}><WireLine w="60%" h={8} dark /><div style={{ height: 4 }} /><WireLine w="40%" /></div>
                  <WireLine w={50} h={10} dark />
                </div>
              ))}
            </div>
            <div style={{ flex: 1, border: "1px dashed #e2e8f0", borderRadius: 10, padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
              <WireLine w="50%" h={10} dark />
              <div style={{ display: "flex", justifyContent: "space-between" }}><WireLine w={70} /><WireLine w={50} /></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><WireLine w={60} /><WireLine w={50} /></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><WireLine w={40} /><WireLine w={50} /></div>
              <div style={{ height: 1, background: "#e2e8f0", margin: "4px 0" }} />
              <div style={{ display: "flex", justifyContent: "space-between" }}><WireLine w={50} h={10} dark /><WireLine w={60} h={10} dark /></div>
              <div style={{ height: 36, background: "#0f172a", borderRadius: 6, marginTop: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: "#fff", letterSpacing: 2 }}>PLACE ORDER</div>
            </div>
          </div>
        </Wire>

        <div style={{ background: "#fffbeb", borderLeft: "3px solid #f59e0b", padding: "10px 14px", borderRadius: "0 6px 6px 0", fontSize: 12, color: "#92400e" }}>
          <strong style={{ display: "block", fontSize: 10, letterSpacing: 1, textTransform: "uppercase", marginBottom: 2 }}>UX Note</strong>
          Step-based checkout: Cart → Shipping (multiple addresses) → Payment Terms (NET-30/60, credit, wire) → PO confirmation with PDF generation.
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════
//  B2B FLOW PAGE
// ══════════════════════════════════════════════════
function FlowPage() {
  const flow = [
    { phase: "01", title: "Account Registration", desc: "Company applies for a B2B account. Business verification includes EIN/Tax ID, DUNS number, trade references, and credit application.", items: ["Company profile form", "Tax certificate upload", "Admin approval queue", "Tiered pricing assignment"] },
    { phase: "02", title: "Catalog & Pricing", desc: "Approved accounts access the B2B catalog with negotiated or tiered pricing invisible to retail customers.", items: ["Contract-based pricing", "Volume discount tiers", "Custom product bundles", "Restricted product access"] },
    { phase: "03", title: "Quoting & Negotiation", desc: "Buyers request quotes for large or custom orders. Sales reps can adjust pricing, apply discounts, and create proposals.", items: ["RFQ submission form", "Sales rep assignment", "Quote builder tool", "Approval workflow"] },
    { phase: "04", title: "Order & Payment", desc: "Purchase orders are placed with flexible B2B payment terms including net terms, wire transfer, and trade credit.", items: ["PO number integration", "NET-30/60/90 terms", "Credit limit management", "Multi-address shipping"] },
    { phase: "05", title: "Fulfillment & Tracking", desc: "Orders are picked, packed, and shipped with real-time tracking. Integration with warehouse management and logistics.", items: ["Warehouse integration", "Carrier API tracking", "Partial shipment support", "Delivery confirmation"] },
    { phase: "06", title: "Post-Sale & Retention", desc: "Invoice management, returns/credits, reorder workflows, and account analytics to drive repeat business.", items: ["Invoice portal", "Credit/return workflow", "Quick reorder feature", "Account health score"] },
  ];

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, fontFamily: "'Instrument Serif', Georgia, serif", color: "#0f172a", marginBottom: 4 }}>B2B Commerce Flow</h1>
        <p style={{ fontSize: 13, color: "#94a3b8", letterSpacing: 0.5 }}>End-to-end business-to-business transaction lifecycle</p>
      </div>

      {/* Overview */}
      <div style={{ background: "linear-gradient(135deg, #0f172a, #1e293b)", borderRadius: 14, padding: 28, marginBottom: 24, color: "#fff" }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: "#60a5fa", marginBottom: 12 }}>How B2B Ecommerce Works</div>
        <div style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(255,255,255,0.7)", maxWidth: 700 }}>
          Unlike B2C, B2B ecommerce involves larger order volumes, negotiated pricing, complex approval workflows, and extended payment terms. The platform serves as a self-service portal for business buyers while maintaining the personalized relationships that drive wholesale commerce.
        </div>
        <div style={{ display: "flex", gap: 32, marginTop: 24 }}>
          {[
            { val: "Higher AOV", sub: "Avg $3,800+ per order" },
            { val: "NET Terms", sub: "30/60/90 day payments" },
            { val: "Multi-Buyer", sub: "Approval hierarchies" },
            { val: "Tiered Price", sub: "Volume-based discounts" },
          ].map((d, i) => (
            <div key={i}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>{d.val}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>{d.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Flow Steps */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {flow.map((f, i) => (
          <div key={i} style={{ background: "#fff", borderRadius: 14, padding: 24, border: "1px solid #f1f5f9", display: "flex", gap: 24, alignItems: "flex-start" }}>
            <div style={{
              width: 48, height: 48, borderRadius: 12,
              background: `linear-gradient(135deg, #3b82f6, #1d4ed8)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 16, fontWeight: 800, color: "#fff", flexShrink: 0
            }}>{f.phase}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>{f.title}</div>
              <div style={{ fontSize: 13, color: "#64748b", lineHeight: 1.7, marginBottom: 12 }}>{f.desc}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {f.items.map((item, j) => (
                  <span key={j} style={{
                    padding: "4px 12px", borderRadius: 20, background: "#f8fafc", border: "1px solid #f1f5f9",
                    fontSize: 11, fontWeight: 600, color: "#64748b"
                  }}>{item}</span>
                ))}
              </div>
            </div>
            {i < flow.length - 1 && (
              <div style={{ color: "#e2e8f0", alignSelf: "center" }}><Icons.ChevronRight /></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════
//  PRODUCTS PAGE
// ══════════════════════════════════════════════════
function ProductsPage() {
  const products = [
    { name: "Industrial Fastener Kit", sku: "IFK-2400", price: "$142.00", tier: "$128.00 (50+)", stock: 2400, cat: "Hardware" },
    { name: "Hydraulic Pump Assembly", sku: "HPA-880", price: "$2,890.00", tier: "$2,600.00 (10+)", stock: 88, cat: "Machinery" },
    { name: "Safety Helmet Pro", sku: "SHP-5100", price: "$48.50", tier: "$39.00 (200+)", stock: 5100, cat: "PPE" },
    { name: "Welding Wire Spool 50lb", sku: "WWS-320", price: "$186.00", tier: "$165.00 (25+)", stock: 320, cat: "Consumables" },
    { name: "LED Panel Light 4x2", sku: "LPL-960", price: "$78.00", tier: "$68.00 (100+)", stock: 960, cat: "Electrical" },
    { name: "Bearing Set SKF 6205", sku: "BSS-4200", price: "$24.80", tier: "$19.50 (500+)", stock: 4200, cat: "Components" },
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, fontFamily: "'Instrument Serif', Georgia, serif", color: "#0f172a", marginBottom: 4 }}>Product Catalog</h1>
          <p style={{ fontSize: 13, color: "#94a3b8" }}>B2B inventory with tiered pricing</p>
        </div>
        <button style={{ padding: "10px 20px", background: "#0f172a", color: "#fff", border: "none", borderRadius: 8, fontSize: 12, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", cursor: "pointer" }}>+ Add Product</button>
      </div>

      <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #f1f5f9", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#fafbfc" }}>
              {["Product", "SKU", "Base Price", "Tier Price", "Stock", "Category"].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "12px 16px", fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: "#94a3b8", borderBottom: "1px solid #f1f5f9" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr key={i} style={{ cursor: "pointer", transition: "background 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.background = "#fafbfc"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{p.name}</td>
                <td style={{ padding: "14px 16px", fontSize: 12, fontWeight: 600, color: "#3b82f6", fontFamily: "monospace" }}>{p.sku}</td>
                <td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 700, color: "#0f172a" }}>{p.price}</td>
                <td style={{ padding: "14px 16px", fontSize: 12, color: "#10b981", fontWeight: 600 }}>{p.tier}</td>
                <td style={{ padding: "14px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 60, height: 5, background: "#f1f5f9", borderRadius: 3, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${Math.min(p.stock / 50, 100)}%`, background: p.stock > 500 ? "#10b981" : p.stock > 100 ? "#f59e0b" : "#ef4444", borderRadius: 3 }} />
                    </div>
                    <span style={{ fontSize: 12, color: "#64748b", fontWeight: 500 }}>{p.stock.toLocaleString()}</span>
                  </div>
                </td>
                <td style={{ padding: "14px 16px" }}>
                  <span style={{ fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: "#f8fafc", color: "#64748b" }}>{p.cat}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════
//  CUSTOMERS PAGE
// ══════════════════════════════════════════════════
function CustomersPage() {
  const customers = [
    { name: "Apex Manufacturing", contact: "Sarah Mitchell", tier: "Enterprise", orders: 147, ltv: "$412K", status: "Active" },
    { name: "Titan Industrial", contact: "Robert Chen", tier: "Enterprise", orders: 98, ltv: "$286K", status: "Active" },
    { name: "Cornerstone Corp", contact: "James Wright", tier: "Professional", orders: 64, ltv: "$186K", status: "Active" },
    { name: "Meridian Foods Co.", contact: "Lisa Park", tier: "Professional", orders: 52, ltv: "$142K", status: "Active" },
    { name: "BluePeak Supplies", contact: "David Okafor", tier: "Starter", orders: 23, ltv: "$67K", status: "Pending" },
  ];

  const tierColor = { Enterprise: "#3b82f6", Professional: "#8b5cf6", Starter: "#94a3b8" };

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, fontFamily: "'Instrument Serif', Georgia, serif", color: "#0f172a", marginBottom: 4 }}>B2B Accounts</h1>
        <p style={{ fontSize: 13, color: "#94a3b8" }}>Verified business customer directory</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
        {[{ l: "Total Accounts", v: "1,247" }, { l: "Enterprise Tier", v: "89" }, { l: "Avg. LTV", v: "$218K" }].map((m, i) => (
          <div key={i} style={{ background: "#fff", borderRadius: 14, padding: 20, border: "1px solid #f1f5f9", textAlign: "center" }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: "#94a3b8", marginBottom: 6 }}>{m.l}</div>
            <div style={{ fontSize: 26, fontWeight: 800, fontFamily: "'Instrument Serif', Georgia, serif", color: "#0f172a" }}>{m.v}</div>
          </div>
        ))}
      </div>

      <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #f1f5f9", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#fafbfc" }}>
              {["Company", "Contact", "Tier", "Orders", "Lifetime Value", "Status"].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "12px 16px", fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: "#94a3b8", borderBottom: "1px solid #f1f5f9" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {customers.map((c, i) => (
              <tr key={i} style={{ cursor: "pointer" }}
                onMouseEnter={e => e.currentTarget.style.background = "#fafbfc"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 700, color: "#0f172a" }}>{c.name}</td>
                <td style={{ padding: "14px 16px", fontSize: 13, color: "#64748b" }}>{c.contact}</td>
                <td style={{ padding: "14px 16px" }}>
                  <span style={{ fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20, color: tierColor[c.tier], background: tierColor[c.tier] + "12" }}>{c.tier}</span>
                </td>
                <td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 600, color: "#334155" }}>{c.orders}</td>
                <td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 800, color: "#0f172a" }}>{c.ltv}</td>
                <td style={{ padding: "14px 16px" }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: c.status === "Active" ? "#10b981" : "#f59e0b", display: "inline-block", marginRight: 6 }} />
                  <span style={{ fontSize: 12, color: "#64748b" }}>{c.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════
//  MAIN APP
// ══════════════════════════════════════════════════
export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Icons.Dashboard, section: "Overview" },
    { id: "funnel", label: "Sales Funnel", icon: Icons.Funnel, section: "Overview" },
    { id: "wireframes", label: "Wireframes", icon: Icons.Wireframe, section: "Design" },
    { id: "flow", label: "B2B Flow", icon: Icons.Flow, section: "Design" },
    { id: "products", label: "Products", icon: Icons.Products, section: "Commerce" },
    { id: "orders", label: "Orders", icon: Icons.Orders, section: "Commerce" },
    { id: "customers", label: "Accounts", icon: Icons.Customers, section: "Commerce" },
  ];

  const sections = [...new Set(navItems.map(n => n.section))];

  const pages = {
    dashboard: <DashboardPage />,
    funnel: <FunnelPage />,
    wireframes: <WireframePage />,
    flow: <FlowPage />,
    products: <ProductsPage />,
    orders: <DashboardPage />,
    customers: <CustomersPage />,
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "'Outfit', -apple-system, BlinkMacSystemFont, sans-serif", background: "#f8fafc", overflow: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />

      {/* ── Sidebar ── */}
      <aside style={{
        width: sidebarCollapsed ? 68 : 240, height: "100vh", background: "#fff",
        borderRight: "1px solid #f1f5f9", display: "flex", flexDirection: "column",
        transition: "width 0.3s cubic-bezier(0.16, 1, 0.3, 1)", flexShrink: 0, overflow: "hidden"
      }}>
        {/* Logo */}
        <div style={{
          padding: sidebarCollapsed ? "20px 16px" : "20px 24px", borderBottom: "1px solid #f8fafc",
          display: "flex", alignItems: "center", gap: 10, cursor: "pointer", minHeight: 64
        }} onClick={() => setSidebarCollapsed(!sidebarCollapsed)}>
          <div style={{
            width: 32, height: 32, background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
            borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 14, fontWeight: 800, color: "#fff", flexShrink: 0
          }}>B2</div>
          {!sidebarCollapsed && (
            <div>
              <div style={{ fontSize: 15, fontWeight: 800, color: "#0f172a", letterSpacing: 1, lineHeight: 1 }}>TradeHub</div>
              <div style={{ fontSize: 10, color: "#94a3b8", letterSpacing: 0.5 }}>B2B Commerce</div>
            </div>
          )}
        </div>

        {/* Nav Items */}
        <div style={{ flex: 1, padding: "12px 10px", overflowY: "auto" }}>
          {sections.map(section => (
            <div key={section} style={{ marginBottom: 8 }}>
              {!sidebarCollapsed && (
                <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#cbd5e1", padding: "8px 14px 4px" }}>{section}</div>
              )}
              {navItems.filter(n => n.section === section).map(item => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button key={item.id} onClick={() => setActivePage(item.id)} style={{
                    width: "100%", display: "flex", alignItems: "center",
                    gap: 10, padding: sidebarCollapsed ? "10px 14px" : "9px 14px",
                    borderRadius: 8, border: "none", cursor: "pointer",
                    background: isActive ? "#eff6ff" : "transparent",
                    transition: "all 0.15s",
                    justifyContent: sidebarCollapsed ? "center" : "flex-start"
                  }}
                  onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = "#fafbfc"; }}
                  onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = "transparent"; }}
                  >
                    <span style={{ color: isActive ? "#3b82f6" : "#94a3b8", flexShrink: 0, display: "flex" }}><Icon /></span>
                    {!sidebarCollapsed && (
                      <span style={{ fontSize: 13, fontWeight: isActive ? 700 : 500, color: isActive ? "#1d4ed8" : "#64748b" }}>{item.label}</span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Settings */}
        <div style={{ padding: "12px 10px", borderTop: "1px solid #f8fafc" }}>
          <button style={{
            width: "100%", display: "flex", alignItems: "center", gap: 10,
            padding: sidebarCollapsed ? "10px 14px" : "9px 14px", borderRadius: 8,
            border: "none", cursor: "pointer", background: "transparent",
            justifyContent: sidebarCollapsed ? "center" : "flex-start"
          }}
          onMouseEnter={e => e.currentTarget.style.background = "#fafbfc"}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}
          >
            <span style={{ color: "#94a3b8", display: "flex" }}><Icons.Settings /></span>
            {!sidebarCollapsed && <span style={{ fontSize: 13, fontWeight: 500, color: "#64748b" }}>Settings</span>}
          </button>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main style={{ flex: 1, overflow: "auto" }}>
        {/* Top Bar */}
        <header style={{
          position: "sticky", top: 0, zIndex: 10,
          background: "rgba(248,250,252,0.92)", backdropFilter: "blur(12px)",
          padding: "14px 32px", borderBottom: "1px solid #f1f5f9",
          display: "flex", justifyContent: "space-between", alignItems: "center"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{
              padding: "6px 14px", background: "#fff", borderRadius: 8,
              border: "1px solid #e2e8f0", fontSize: 12, color: "#94a3b8",
              width: 240, cursor: "text"
            }}>Search products, orders, accounts...</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981" }} />
            <div style={{ fontSize: 12, fontWeight: 600, color: "#64748b" }}>Admin Portal</div>
            <div style={{
              width: 32, height: 32, borderRadius: "50%",
              background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, fontWeight: 700, color: "#fff"
            }}>ZF</div>
          </div>
        </header>

        {/* Page Content */}
        <div style={{ padding: 32, maxWidth: 1100 }}>
          {pages[activePage]}
        </div>
      </main>
    </div>
  );
}