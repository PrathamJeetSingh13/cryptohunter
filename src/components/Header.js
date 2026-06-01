import React from 'react';
import { useNavigate } from 'react-router-dom';

function Header() {
  const navigate = useNavigate();
  return (
    <div style={{
      background: '#14161a',
      padding: '16px 40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      <span
        onClick={() => navigate('/')}
        style={{
          color: '#87CEEB',
          fontSize: '24px',
          fontWeight: 'bold',
          cursor: 'pointer',
          fontFamily: 'Montserrat'
        }}>
        CryptoHunter
      </span>
    </div>
  );
}

export default Header;
