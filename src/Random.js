import React, { useState } from 'react';

function Random() {
  const [count, setCount] = useState(null);
  const [total, setTotal] = useState(0);
  const [last, setLast] = useState(null);
  const [history, setHistory] = useState([]);
  const [btnHovered, setBtnHovered] = useState(false);
  const [resetHovered, setResetHovered] = useState(false);

  function randnum() {
    const newrandom = Math.floor(Math.random() * 100) + 1;
    setLast(count);
    setCount(newrandom);
    setTotal(t => t + 1);
    setHistory(prev => [newrandom, ...prev].slice(0, 6));
  }

  function handleReset() {
    setCount(null);
    setTotal(0);
    setLast(null);
    setHistory([]);
  }

  const tier = count === null ? null : count <= 33 ? 'low' : count <= 66 ? 'mid' : 'high';
  const zoneColor = { low: '#E24B4A', mid: '#EF9F27', high: '#1D9E75' };
  const zoneLabel = { low: 'low zone', mid: 'mid zone', high: 'high zone' };
  const activeColor = tier ? zoneColor[tier] : '#1e1e1e';
  const pct = count ?? 0;

  return (
    <div style={{
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      minHeight: '100vh', padding: '2.5rem 1rem',
      background: '#0a0a0a', fontFamily: "'Segoe UI', monospace",
    }}>
      <div style={{ width: '100%', maxWidth: '360px' }}>

        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          
          <span style={{ fontSize: '11px', color: '#333', fontFamily: 'monospace' }}>TOTAL RUNS: {total}</span>
        </div>

       
        <div style={{ border: '1px solid #1e1e1e', borderRadius: '20px', overflow: 'hidden', marginBottom: '12px' }}>

        
          <div style={{ background: '#111', padding: '1.5rem 1.5rem 0', borderBottom: '1px solid #1e1e1e' }}>
            <p style={{ fontSize: '15px', color: '#333', letterSpacing: '0.14em', textTransform: 'uppercase', margin: '0 0 1rem', fontFamily: 'monospace' }}>
              Random number generator
            </p>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', paddingBottom: '1.25rem' }}>
              <div>
                <div style={{
                  fontSize: '96px', fontWeight: '700', lineHeight: 1,
                  color: count === null ? '#1e1e1e' : activeColor,
                  letterSpacing: '-4px', fontFamily: 'monospace',
                  transition: 'color 0.2s',
                }}>
                  {count === null ? '00' : String(count).padStart(2, '0')}
                </div>
                <p style={{
                  fontSize: '11px', margin: '6px 0 0', fontFamily: 'monospace',
                  letterSpacing: '0.08em',
                  color: count === null ? '#252525' : activeColor,
                }}>
                  {count === null ? '— awaiting —' : `— ${zoneLabel[tier]} —`}
                </p>
              </div>

             
              <div style={{ textAlign: 'right' }}>
                <div style={{
                  width: '48px', height: '80px', border: '1px solid #1e1e1e',
                  borderRadius: '6px', overflow: 'hidden',
                  display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
                }}>
                  <div style={{
                    background: count === null ? '#1e1e1e' : activeColor,
                    width: '100%', height: `${pct}%`,
                    transition: 'height 0.4s ease, background 0.3s',
                  }} />
                </div>
                <p style={{
                  fontSize: '10px', margin: '4px 0 0', fontFamily: 'monospace',
                  color: count === null ? '#2a2a2a' : activeColor,
                }}>
                  {pct}%
                </p>
              </div>
            </div>
          </div>

        
          <div style={{
            background: '#0d0d0d', padding: '1rem 1.5rem',
            display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px',
          }}>
            {[['MIN', '01', '#2a2a2a'], ['LAST', last ? String(last).padStart(2,'0') : '--', '#444'], ['MAX', '100', '#2a2a2a']].map(([label, val, col]) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '10px', color: '#2a2a2a', margin: '0 0 3px', letterSpacing: '0.1em', fontFamily: 'monospace' }}>{label}</p>
                <p style={{ fontSize: '18px', fontWeight: '700', color: col, margin: 0, fontFamily: 'monospace' }}>{val}</p>
              </div>
            ))}
          </div>
        </div>

   
        <div style={{
          border: `1px solid ${count === null ? '#1a1a1a' : activeColor}`,
          borderRadius: '12px', padding: '10px 16px',
          marginBottom: '12px', background: '#0d0d0d', textAlign: 'center',
          transition: 'border-color 0.3s',
        }}>
          <p style={{
            fontSize: '12px', margin: 0, fontFamily: 'monospace',
            letterSpacing: '0.06em',
            color: count === null ? '#2a2a2a' : activeColor,
          }}>
            {count === null ? 'No number generated yet' : `Generated: ${count}  (1 – 100)`}
          </p>
        </div>

     
        <button
          onClick={randnum}
          onMouseOver={() => setBtnHovered(true)}
          onMouseOut={() => setBtnHovered(false)}
          style={{
            width: '100%', padding: '15px', borderRadius: '12px',
            border: '1px solid #1D9E75',
            background: btnHovered ? '#1D9E75' : '#0d0d0d',
            color: btnHovered ? '#E1F5EE' : '#1D9E75',
            fontSize: '14px', fontWeight: '700', cursor: 'pointer',
            letterSpacing: '0.12em', textTransform: 'uppercase',
            fontFamily: 'monospace', transition: 'all 0.2s', marginBottom: '8px',
          }}
        >
          [ Generate ]
        </button>

      
        <button
          onClick={handleReset}
          onMouseOver={() => setResetHovered(true)}
          onMouseOut={() => setResetHovered(false)}
          style={{
            width: '100%', padding: '11px', borderRadius: '12px',
            border: `1px solid ${resetHovered ? '#E24B4A' : '#1e1e1e'}`,
            background: '#0d0d0d',
            color: resetHovered ? '#E24B4A' : '#2a2a2a',
            fontSize: '12px', cursor: 'pointer',
            letterSpacing: '0.12em', textTransform: 'uppercase',
            fontFamily: 'monospace', transition: 'all 0.2s',
          }}
        >
          [ Reset ]
        </button>

   
        {history.length > 0 && (
          <div style={{ marginTop: '12px', display: 'flex', gap: '6px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {history.map((n, i) => {
              const t = n <= 33 ? 'low' : n <= 66 ? 'mid' : 'high';
              const c = zoneColor[t];
              return (
                <span key={i} style={{
                  padding: '3px 10px', borderRadius: '20px', fontSize: '11px',
                  background: '#111', color: c, border: `1px solid ${c}`,
                  fontFamily: 'monospace', fontWeight: '700',
                }}>
                  {n}
                </span>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}

export default Random;