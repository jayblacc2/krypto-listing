import React from "react";

function SortSelector({ sortBy, onSortChange }) {
  return (
    <div className="controls">
      <label htmlFor="sort">Sort By:</label>
      <select
        value={sortBy}
        id="sort"
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="market_cap_desc">Market Cap (Desc)</option>
        <option value="market_cap_asc">Market Cap (Asc)</option>
        <option value="price_desc">Price (Desc)</option>
        <option value="price_asc">Price (Asc)</option>
        <option value="price_change_percentage_24h_desc">
          Price Change (Desc)
        </option>
        <option value="price_change_percentage_24h_asc">
          Price Change (Asc)
        </option>
      </select>
    </div>
  );
}

export default SortSelector;
