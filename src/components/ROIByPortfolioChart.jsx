import React from 'react';

function getROIColor(roi) {
  if (roi === null) return '#9ca3af';
  if (roi > 100) return '#2e7d32';
  if (roi >= 50) return '#fbbf24';
  return '#d32f2f';
}

function ROIByPortfolioChart({ data = [] }) {
  if (!data || data.length === 0) {
    return (
      <div className="chart-container" style={{ padding: '1.5rem', backgroundColor: '#ffffff', borderRadius: '0.5rem' }}>
        <h3 className="chart-title" style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem', color: '#000' }}>
          ROI by Portfolio
        </h3>
        <div style={{ padding: '2rem', textAlign: 'center', color: '#6b7280' }}>
          No data available
        </div>
      </div>
    );
  }

  const knownRois = data.map(d => d.roi).filter(roi => roi !== null && roi !== undefined);
  const maxValue = Math.max(100, ...knownRois);

  return (
    <div className="chart-container" style={{ padding: '1.5rem', backgroundColor: '#ffffff', borderRadius: '0.5rem' }}>
      <h3 className="chart-title" style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem', color: '#000' }}>
        ROI by Portfolio
      </h3>

      <div style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>
        {data.map((item, index) => {
          const hasRoi = item.roi !== null && item.roi !== undefined;
          const barPercent = hasRoi ? Math.min(100, (Math.max(item.roi, 0) / maxValue) * 100) : 0;
          const targetPercent = Math.min(100, (100 / maxValue) * 100);

          return (
            <div key={index} style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{item.portfolioName}</span>
                <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                  {hasRoi ? `${item.roi.toFixed(1)}%` : 'Incomplete'}
                </span>
              </div>
              <div style={{
                position: 'relative',
                height: '32px',
                backgroundColor: '#f3f4f6',
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div
                  style={{
                    width: `${barPercent}%`,
                    height: '100%',
                    backgroundColor: getROIColor(hasRoi ? item.roi : null),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontSize: '0.75rem',
                    fontWeight: 600
                  }}
                  title={`Monthly Cost: $${item.monthlyCost.toLocaleString()}${hasRoi ? ` | Outcomes: $${item.outcomesValue.toLocaleString()}` : ''}`}
                >
                  {barPercent > 10 && hasRoi ? `${item.roi.toFixed(0)}%` : ''}
                </div>
                <div
                  style={{
                    position: 'absolute',
                    left: `${targetPercent}%`,
                    top: 0,
                    bottom: 0,
                    width: '2px',
                    backgroundColor: '#6b7280'
                  }}
                  title="Target: 100%"
                />
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.875rem', marginTop: '1rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '16px', height: '16px', backgroundColor: '#2e7d32', borderRadius: '2px' }}></div>
          <span>ROI &gt; 100%</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '16px', height: '16px', backgroundColor: '#fbbf24', borderRadius: '2px' }}></div>
          <span>ROI 50-100%</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '16px', height: '16px', backgroundColor: '#d32f2f', borderRadius: '2px' }}></div>
          <span>ROI &lt; 50%</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '16px', height: '16px', backgroundColor: '#9ca3af', borderRadius: '2px' }}></div>
          <span>Incomplete data</span>
        </div>
      </div>
    </div>
  );
}

export default ROIByPortfolioChart;
