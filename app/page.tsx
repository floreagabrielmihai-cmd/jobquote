
import Link from 'next/link';
import {
  Plus,
  ArrowUpRight,
  FileText,
  Users,
  CheckCircle2,
  Clock3,
  TrendingUp,
  Wallet,
  BarChart3
} from 'lucide-react';

import { demoEstimates } from '@/lib/demo-data';
import { money, estimateTotal } from '@/lib/format';

const chartStatuses = [
  { key: 'accepted', label: 'Accepted', color: '#f28c28' },
  { key: 'sent', label: 'Sent', color: '#64748b' },
  { key: 'draft', label: 'Draft', color: '#cbd5e1' },
  { key: 'declined', label: 'Declined', color: '#e07868' },
  { key: 'expired', label: 'Expired', color: '#9b8ac4' }
];

function statusLabel(status: string) {
  return <span className={`pill ${status}`}>{status}</span>;
}

export default function Dashboard() {
  const accepted = demoEstimates.filter(e => e.status === 'accepted');
  const sent = demoEstimates.filter(e => e.status === 'sent');
  const drafts = demoEstimates.filter(e => e.status === 'draft');

  const acceptedValue = accepted.reduce(
    (sum, e) =>
      sum + estimateTotal(e.items, e.taxRate, e.discount).total,
    0
  );

  const totalValue = demoEstimates.reduce(
    (sum, e) =>
      sum + estimateTotal(e.items, e.taxRate, e.discount).total,
    0
  );

  const totalQuotes = demoEstimates.length;

  const conversionRate = sent.length + accepted.length > 0
    ? Math.round(
        (accepted.length / (sent.length + accepted.length)) * 100
      )
    : 0;

  const statusData = chartStatuses.map(status => {
    const items = demoEstimates.filter(
      e => e.status === status.key
    );

    return {
      ...status,
      count: items.length,
      value: items.reduce(
        (sum, e) =>
          sum + estimateTotal(e.items, e.taxRate, e.discount).total,
        0
      )
    };
  });

  const maxValue = Math.max(
    ...statusData.map(item => item.value),
    1
  );

  const acceptedPct = totalQuotes
    ? (statusData[0].count / totalQuotes) * 100
    : 0;

  const sentPct = totalQuotes
    ? (statusData[1].count / totalQuotes) * 100
    : 0;

  const draftPct = totalQuotes
    ? (statusData[2].count / totalQuotes) * 100
    : 0;

  const declinedPct = totalQuotes
    ? (statusData[3].count / totalQuotes) * 100
    : 0;

  const sentEnd = acceptedPct + sentPct;
  const draftEnd = sentEnd + draftPct;
  const declinedEnd = draftEnd + declinedPct;

  const donutBackground = totalQuotes
    ? `conic-gradient(
        #f28c28 0% ${acceptedPct}%,
        #64748b ${acceptedPct}% ${sentEnd}%,
        #cbd5e1 ${sentEnd}% ${draftEnd}%,
        #e07868 ${draftEnd}% ${declinedEnd}%,
        #9b8ac4 ${declinedEnd}% 100%
      )`
    : '#e8e9ec';

  return (
    <main className="main">

      {/* HEADER */}

      <div className="topbar">
        <div>
          <div className="eyebrow">BUSINESS OVERVIEW</div>
          <h1 className="h1">Dashboard</h1>
          <div className="sub">
            Track your estimates and business performance.
          </div>
        </div>

        <div className="avatar">A</div>
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'flex-end',
        marginTop: -8,
        marginBottom: 22
      }}>
        <Link className="btn btn-primary" href="/estimates/new">
          <Plus size={16} />
          Create estimate
        </Link>
      </div>

      {/* KPI CARDS */}

      <section className="stats">

        <div className="stat">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div className="stat-label">Accepted estimates</div>
            <CheckCircle2 size={19} color="#f28c28" />
          </div>
          <div className="stat-value">{accepted.length}</div>
          <div className="stat-note">Successfully accepted quotes</div>
        </div>

        <div className="stat">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div className="stat-label">Awaiting response</div>
            <Clock3 size={19} color="#64748b" />
          </div>
          <div className="stat-value">{sent.length}</div>
          <div className="stat-note">Waiting for customer feedback</div>
        </div>

        <div className="stat">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div className="stat-label">Draft estimates</div>
            <FileText size={19} color="#f28c28" />
          </div>
          <div className="stat-value">{drafts.length}</div>
          <div className="stat-note">Ready to finish and send</div>
        </div>

        <div className="stat">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div className="stat-label">Accepted value</div>
            <Wallet size={19} color="#f28c28" />
          </div>
          <div className="stat-value" style={{ fontSize: 24 }}>
            {money(acceptedValue)}
          </div>
          <div className="stat-note">Value of accepted estimates</div>
        </div>

      </section>

      {/* ANALYTICS */}

      <section style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1.6fr) minmax(270px, 1fr)',
        gap: 18,
        marginBottom: 22
      }}>

        {/* VALUE BY STATUS */}

        <div className="panel">
          <div className="panel-head">
            <div>
              <div className="panel-title">Estimate value</div>
              <div className="muted">
                Total value grouped by estimate status
              </div>
            </div>
            <BarChart3 size={21} color="#f28c28" />
          </div>

          <div style={{
            font: '800 28px Manrope',
            marginBottom: 22
          }}>
            {money(totalValue)}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 17 }}>
            {statusData.map(item => (
              <div key={item.key}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 7,
                  fontSize: 12
                }}>
                  <span style={{ fontWeight: 700 }}>
                    <span style={{
                      display: 'inline-block',
                      width: 9,
                      height: 9,
                      borderRadius: 3,
                      background: item.color,
                      marginRight: 8
                    }} />
                    {item.label}
                  </span>
                  <span style={{ color: '#737b87', fontWeight: 600 }}>
                    {money(item.value)}
                  </span>
                </div>

                <div style={{
                  height: 9,
                  background: '#f0f1f3',
                  borderRadius: 20,
                  overflow: 'hidden'
                }}>
                  <div style={{
                    height: '100%',
                    width: `${(item.value / maxValue) * 100}%`,
                    background: item.color,
                    borderRadius: 20,
                    transition: 'width .3s ease'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* DONUT CHART */}

        <div className="panel">
          <div className="panel-head">
            <div>
              <div className="panel-title">Estimate overview</div>
              <div className="muted">Breakdown by status</div>
            </div>
            <TrendingUp size={21} color="#f28c28" />
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            padding: '12px 0 22px'
          }}>
            <div style={{
              width: 164,
              height: 164,
              borderRadius: '50%',
              background: donutBackground,
              display: 'grid',
              placeItems: 'center',
              position: 'relative'
            }}>
              <div style={{
                width: 112,
                height: 112,
                background: 'white',
                borderRadius: '50%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <strong style={{
                  font: '800 29px Manrope',
                  color: '#20242b'
                }}>
                  {totalQuotes}
                </strong>
                <span style={{ fontSize: 11, color: '#737b87' }}>
                  Estimates
                </span>
              </div>
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 13
          }}>
            {statusData.map(item => (
              <div key={item.key} style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                fontSize: 12
              }}>
                <span style={{
                  width: 9,
                  height: 9,
                  borderRadius: 3,
                  background: item.color,
                  flexShrink: 0
                }} />
                <span style={{ color: '#737b87' }}>{item.label}</span>
                <strong>{item.count}</strong>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* PERFORMANCE CARDS */}

      <section style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: 16,
        marginBottom: 22
      }}>

        <div className="panel">
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{
              background: '#fff0df',
              padding: 11,
              borderRadius: 10,
              color: '#df7616'
            }}>
              <TrendingUp size={21} />
            </div>
            <div>
              <div className="muted">Acceptance rate</div>
              <div style={{
                font: '800 25px Manrope',
                marginTop: 4
              }}>
                {conversionRate}%
              </div>
            </div>
          </div>
          <div className="muted" style={{ marginTop: 15 }}>
            Accepted out of sent and accepted estimates
          </div>
        </div>

        <div className="panel">
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{
              background: '#fff0df',
              padding: 11,
              borderRadius: 10,
              color: '#df7616'
            }}>
              <FileText size={21} />
            </div>
            <div>
              <div className="muted">Total estimates</div>
              <div style={{
                font: '800 25px Manrope',
                marginTop: 4
              }}>
                {totalQuotes}
              </div>
            </div>
          </div>
          <div className="muted" style={{ marginTop: 15 }}>
            All estimates in this workspace
          </div>
        </div>

        <div className="panel">
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{
              background: '#fff0df',
              padding: 11,
              borderRadius: 10,
              color: '#df7616'
            }}>
              <Users size={21} />
            </div>
            <div>
              <div className="muted">Customer activity</div>
              <div style={{
                font: '800 25px Manrope',
                marginTop: 4
              }}>
                {sent.length}
              </div>
            </div>
          </div>
          <div className="muted" style={{ marginTop: 15 }}>
            Estimates awaiting a response
          </div>
        </div>

      </section>

      {/* RECENT ESTIMATES */}

      <section className="panel">
        <div className="panel-head">
          <div>
            <div className="panel-title">Recent estimates</div>
            <div className="muted">
              Keep track of your latest customer quotes.
            </div>
          </div>

          <Link href="/estimates/new" className="btn btn-light">
            New estimate <Plus size={14} />
          </Link>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Estimate</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Total</th>
              </tr>
            </thead>

            <tbody>
              {demoEstimates.slice(0, 5).map(e => (
                <tr key={e.id}>
                  <td>
                    <Link
                      href={`/estimates/${e.id}`}
                      style={{
                        fontWeight: 700,
                        color: '#df7616',
                        textDecoration: 'none'
                      }}
                    >
                      {e.number}
                    </Link>
                    <div className="muted">{e.title}</div>
                  </td>

                  <td>
                    <div className="client">{e.clientName}</div>
                    <div className="muted">{e.clientEmail}</div>
                  </td>

                  <td>{e.issueDate}</td>
                  <td>{statusLabel(e.status)}</td>

                  <td style={{
                    textAlign: 'right',
                    fontWeight: 700
                  }}>
                    {money(
                      estimateTotal(e.items, e.taxRate, e.discount).total,
                      e.currency
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* QUICK ACTIONS */}

      <section className="section" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
        gap: 16
      }}>

        <div className="panel">
          <div style={{
            display: 'flex',
            gap: 12,
            alignItems: 'center'
          }}>
            <div style={{
              background: '#fff0df',
              padding: 11,
              borderRadius: 10,
              color: '#df7616'
            }}>
              <FileText size={21} />
            </div>

            <div>
              <div className="panel-title">
                Create a professional quote
              </div>
              <div className="muted">
                Build and send an estimate in minutes.
              </div>
            </div>
          </div>

          <Link
            href="/estimates/new"
            className="btn btn-primary"
            style={{ marginTop: 18 }}
          >
            Start an estimate <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="panel">
          <div style={{
            display: 'flex',
            gap: 12,
            alignItems: 'center'
          }}>
            <div style={{
              background: '#fff0df',
              padding: 11,
              borderRadius: 10,
              color: '#df7616'
            }}>
              <Users size={21} />
            </div>

            <div>
              <div className="panel-title">
                Customer relationships
              </div>
              <div className="muted">
                Your customer list and quote history in one place.
              </div>
            </div>
          </div>

          <div className="muted" style={{ marginTop: 18 }}>
            Customer management is part of the next MVP milestone.
          </div>
        </div>

      </section>

      <div className="muted" style={{ marginTop: 22 }}>
        Demo workspace · Sample data only · Cloud storage is not connected yet.
      </div>

    </main>
  );
}
