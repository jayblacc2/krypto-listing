import { Link } from "react-router";

const CoinCard = ({ crypto }) => {
  return (
    <Link to={`/coin/${crypto.id}`}>
      <div className="coin-card">
        <div className="coin-header">
          <img src={crypto.image} alt={crypto.name} className="coin-image" />
          <div>
            <h2>{crypto.name}</h2>
            <p className="symbol">{crypto.symbol.toUpperCase()}</p>
          </div>
        </div>
        <p>Price: ${crypto.current_price.toLocaleString()}</p>
        <p
          className={
            crypto.price_change_percentage_24h > 0 ? "positive" : "negative"
          }
        >
          {crypto.price_change_percentage_24h.toFixed(2)}%
        </p>
        <p>Market Cap: {crypto.market_cap.toLocaleString()}</p>
      </div>
    </Link>
  );
};

export default CoinCard;
