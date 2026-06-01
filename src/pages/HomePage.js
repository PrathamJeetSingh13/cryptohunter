import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function HomePage() {
  const [coins, setCoins] = useState([]);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1')
      .then(res => setCoins(res.data))
      .catch(err => console.log(err));
  }, []);

  const filtered = coins.filter(coin =>
    coin.name.toLowerCase().includes(search.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ background: '#14161a', minHeight: '100vh', padding: '20px 40px' }}>
      <h1 style={{ color: 'white', textAlign: 'center', fontFamily: 'Montserrat' }}>
        Track Your Crypto
      </h1>
      <input
        placeholder="Search crypto..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{
          display: 'block', margin: '20px auto', padding: '12px 20px',
          width: '50%', borderRadius: '8px', border: '1px solid #87CEEB',
          background: '#1e1e2e', color: 'white', fontSize: '16px'
        }}
      />
      <table style={{ width: '100%', borderCollapse: 'collapse', color: 'white' }}>
        <thead>
          <tr style={{ background: '#87CEEB', color: 'black' }}>
            <th style={{ padding: '12px' }}>Coin</th>
            <th style={{ padding: '12px' }}>Price</th>
            <th style={{ padding: '12px' }}>24h Change</th>
            <th style={{ padding: '12px' }}>Market Cap</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(coin => (
            <tr key={coin.id}
              onClick={() => navigate(`/coin/${coin.id}`)}
              style={{ cursor: 'pointer', borderBottom: '1px solid #333' }}
              onMouseEnter={e => e.currentTarget.style.background = '#1e1e2e'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <td style={{ padding: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img src={coin.image} alt={coin.name} width={30} />
                <span>{coin.name}</span>
                <span style={{ color: '#aaa', fontSize: '12px' }}>{coin.symbol.toUpperCase()}</span>
              </td>
              <td style={{ padding: '12px', textAlign: 'center' }}>${coin.current_price.toLocaleString()}</td>
              <td style={{ padding: '12px', textAlign: 'center', color: coin.price_change_percentage_24h > 0 ? '#00ff00' : '#ff4444' }}>
                {coin.price_change_percentage_24h?.toFixed(2)}%
              </td>
              <td style={{ padding: '12px', textAlign: 'center' }}>${coin.market_cap.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default HomePage;
