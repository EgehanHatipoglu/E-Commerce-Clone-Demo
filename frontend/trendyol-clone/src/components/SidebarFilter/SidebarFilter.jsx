import React from 'react';
import './SidebarFilter.css';

const SidebarFilter = () => {
    return (
        <aside className="sidebar-filter">
            <div className="filter-section">
                <h3 className="filter-title">İlgili Kategoriler</h3>
                <ul className="filter-list categories">
                    <li><a href="#" className="active">Erkek Giyim</a></li>
                    <li><a href="#">Erkek Ayakkabı</a></li>
                    <li><a href="#">Erkek Saat & Aksesuar</a></li>
                    <li><a href="#">Erkek İç Giyim</a></li>
                    <li><a href="#">Erkek Kozmetik</a></li>
                </ul>
            </div>

            <div className="filter-section">
                <h3 className="filter-title">Markalar</h3>
                <div className="search-brand">
                    <input type="text" placeholder="Marka Ara" />
                </div>
                <ul className="filter-list checks">
                    <li>
                        <label className="checkbox-label">
                            <input type="checkbox" />
                            <span className="checkmark"></span>
                            <span className="label-text">Trendyol Man</span>
                        </label>
                        <span className="item-count">(12450)</span>
                    </li>
                    <li>
                        <label className="checkbox-label">
                            <input type="checkbox" />
                            <span className="checkmark"></span>
                            <span className="label-text">DeFacto</span>
                        </label>
                        <span className="item-count">(8320)</span>
                    </li>
                    <li>
                        <label className="checkbox-label">
                            <input type="checkbox" />
                            <span className="checkmark"></span>
                            <span className="label-text">Koton</span>
                        </label>
                        <span className="item-count">(5120)</span>
                    </li>
                    <li>
                        <label className="checkbox-label">
                            <input type="checkbox" />
                            <span className="checkmark"></span>
                            <span className="label-text">Mavi</span>
                        </label>
                        <span className="item-count">(4250)</span>
                    </li>
                    <li>
                        <label className="checkbox-label">
                            <input type="checkbox" />
                            <span className="checkmark"></span>
                            <span className="label-text">Avva</span>
                        </label>
                        <span className="item-count">(2100)</span>
                    </li>
                </ul>
            </div>

            <div className="filter-section">
                <h3 className="filter-title">Fiyat</h3>
                <div className="price-inputs">
                    <input type="number" placeholder="En Az" className="price-input" />
                    <span className="price-separator">-</span>
                    <input type="number" placeholder="En Çok" className="price-input" />
                    <button className="price-submit">Ara</button>
                </div>
            </div>

            <div className="filter-section">
                <h3 className="filter-title">Beden</h3>
                <div className="size-grid">
                    <button className="size-btn">XS</button>
                    <button className="size-btn active">S</button>
                    <button className="size-btn">M</button>
                    <button className="size-btn">L</button>
                    <button className="size-btn">XL</button>
                    <button className="size-btn">XXL</button>
                </div>
            </div>
        </aside>
    );
};

export default SidebarFilter;
