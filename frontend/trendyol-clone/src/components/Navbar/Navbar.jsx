import React from 'react';
import { Search, User, Heart, ShoppingCart } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <header className="navbar-wrapper">
      <div className="navbar-top container">
        <div className="navbar-logo">
          <a href="/">
            <span className="logo-text">trendyol</span>
          </a>
        </div>
        
        <div className="navbar-search">
          <input 
            type="text" 
            placeholder="Aradığınız ürün, kategori veya markayı yazınız" 
            className="search-input"
          />
          <button aria-label="Ara" className="search-button">
            <Search size={20} color="var(--color-brand)" />
          </button>
        </div>
        
        <div className="navbar-actions">
          <a href="/account" className="action-item">
            <User size={20} />
            <span>Giriş Yap</span>
          </a>
          <a href="/favorites" className="action-item">
            <Heart size={20} />
            <span>Favorilerim</span>
          </a>
          <a href="/cart" className="action-item cart-action">
            <ShoppingCart size={20} />
            <span>Sepetim</span>
            <span className="cart-badge">2</span>
          </a>
        </div>
      </div>
      
      <nav className="navbar-bottom">
        <div className="container">
          <ul className="category-menu">
            <li><a href="/kadin">KADIN</a></li>
            <li><a href="/erkek" className="active">ERKEK</a></li>
            <li><a href="/anne-cocuk">ANNE & ÇOCUK</a></li>
            <li><a href="/ev-yasam">EV & YAŞAM</a></li>
            <li><a href="/supermarket">SÜPERMARKET</a></li>
            <li><a href="/kozmetik">KOZMETİK</a></li>
            <li><a href="/ayakkabi-canta">AYAKKABI & ÇANTA</a></li>
            <li><a href="/elektronik">ELEKTRONİK</a></li>
            <li><a href="/spor-outdoor">SPOR & OUTDOOR</a></li>
            <li><a href="/cok-satanlar" className="highlight">ÇOK SATANLAR</a></li>
            <li><a href="/flas-urunler" className="highlight">FLAŞ ÜRÜNLER</a></li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
