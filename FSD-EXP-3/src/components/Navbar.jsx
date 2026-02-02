
import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{ padding: '10px', borderBottom: '1px solid #ccc', background: '#f8f9fa' }}>
      <Link to="/" style={{ margin: '0 10px' }}>Home</Link> |
      <Link to="/about" style={{ margin: '0 10px' }}>About</Link> |
      <Link to="/contact" style={{ margin: '0 10px' }}>Contact</Link> |
      <Link to="/dashboard" style={{ margin: '0 10px' }}>Dashboard</Link> |
      <Link to="/profile" style={{ margin: '0 10px' }}>Profile</Link>
    </nav>
  );
}

export default Navbar;
