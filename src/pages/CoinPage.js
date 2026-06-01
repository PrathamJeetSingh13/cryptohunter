import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend } from 'chart.js';

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend);

function CoinPage() {
  const { id } = useParams();
  const [coin, setCoin] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [days, setDays] = useState(7);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`https://api.coingecko.com/api/v3/coins/${id}`)
      .then(res => setCoin(res.data));
  }, [id]);

  useEffect(() => {
    setLoading(true);
    setError('');
    axios.get(`https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=usd&days=${days}`)
      .then(res => { setChartData(res.data.prices); setLoading(false); })
      .catch(() => { setError('Too many requests. Wait 30 seconds and try again.'); setLoading(false); });
  }, [id, days]);

  if (!coin) return <div style={{ color: 'white', textAlign: 'center', marginTop: '100px' }}>Loading...</div>;

  const data = {
    labels: chartData.map(d => new Date(d[0]).toLocaleDateString()),
    datasets: [{
      label: `${coin.name} Price (USD)`,
      data: chartData.map(d => d[1]),
      borderColor: '#87CEEB',
      fill: false,
      pointRadius: 0,
    }]
  };

  return (
    <div style={{ background: '#14161a', minHeight: '100vh', padding: '20px 40px', color: 'white' }}>
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <img src={coin.image.large} alt={coin.name} width={80} />
        <h1 style={{ fontFamily: 'Montserrat' }}>{coin.name}</h1>
        <h2 style={{ color: '#87CEEB' }}>${coin.market_data.current_price.usd.toLocaleString()}</h2>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        {[7, 30, 90, 365].map(d => (
          <button key={d} onClick={() => setDays(d)}
            style={{
              margin: '0 8px', padding: '8px 20px', borderRadius: '6px',
              background: days === d ? '#87CEEB' : 'transparent',
              color: days === d ? 'black' : 'white',
              border: '1px solid #87CEEB', cursor: 'pointer'
            }}>
            {d === 365 ? '1Y' : d === 90 ? '3M' : d === 30 ? '1M' : '7D'}
          </button>
        ))}
      </div>

      {loading && <p style={{ textAlign: 'center', color: '#87CEEB' }}>Loading chart...</p>}
      {error && <p style={{ textAlign: 'center', color: '#ff4444' }}>{error}</p>}
      {!loading && !error && <Line data={data} />}

      <div style={{ marginTop: '40px', fontSize: '16px', lineHeight: '2' }}>
        <p><b>Market Cap Rank:</b> #{coin.market_cap_rank}</p>
        <p><b>24h High:</b> ${coin.market_data.high_24h.usd.toLocaleString()}</p>
        <p><b>24h Low:</b> ${coin.market_data.low_24h.usd.toLocaleString()}</p>
        <p><b>All Time High:</b> ${coin.market_data.ath.usd.toLocaleString()}</p>
      </div>
    </div>
  );
}

export default CoinPage;
