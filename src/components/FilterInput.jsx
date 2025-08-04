const FilterInput = ({ filter, onFilterChange }) => {
  return (
    <div className="filter">
      <input
        type="text"
        id="filter-input"
        value={filter}
        onChange={(e) => onFilterChange(e.target.value)}
        placeholder="Filter cryptos"
      />
    </div>
  );
};

export default FilterInput;
