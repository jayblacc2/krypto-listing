const LimitSelector = ({ pageLimit, onPageLimit }) => {
  return (
    <div className="controls">
      <label htmlFor="limit">Show</label>
      <select
        value={pageLimit}
        onChange={(e) => onPageLimit(Number(e.target.value))}
      >
        <option value="10">10</option>
        <option value="20">20</option>
        <option value="30">30</option>
        <option value="40">40</option>
      </select>
    </div>
  );
};

export default LimitSelector;
