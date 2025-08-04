import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import Spinner from "../components/Spinner";
import CoinChart from "../components/CoinChart";
const API_URL = import.meta.env.VITE_COIN_ID;

function CoinDetailPage() {
  const { id } = useParams();
  const [crypto, setCrypto] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showAllCategories, setShowAllCategories] = useState(false);

  useEffect(() => {
    const getCoin = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`${API_URL}/${id}`);
        if (!res.ok) throw new Error("Coin not found");
        const data = await res.json();
        setCrypto(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    getCoin();
  }, [id]);

  return (
    <div className="coin-details-container">
      <Link to={`/`}>⬅Back home</Link>
      <h3>
        {crypto?.name
          ? `${crypto.name}  (${crypto?.symbol.toUpperCase()})`
          : "Coin Details"}
      </h3>
      {isLoading && <Spinner size={50} color="#00ff88" />}
      {error && <div className="error">❌{error}</div>}
      {!isLoading && !error && crypto && (
        <>
          <img
            src={crypto?.image?.large || "/placeholder-image.png"}
            alt={crypto?.name || "Cryptocurrency"}
            className="coin-details-image"
          />
          <p>
            {(crypto?.description?.en?.split(". ")[0] || "No description available")}
          </p>
          <div className="coin-details-info">
            <h3>Rank: #{crypto.market_cap_rank}</h3>
            <h3>
              Current price:{" "}
              {crypto.market_data.current_price.usd.toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
              })}{" "}
            </h3>
            <h4>
              Market cap:{" "}
              {crypto.market_data.market_cap.usd.toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
              })}{" "}
            </h4>
            <h4>
              24h Low:{" "}
              {crypto.market_data.low_24h.usd.toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
              })}
            </h4>
            <h4>
              24h High:{" "}
              {crypto.market_data.high_24h.usd.toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
              })}
            </h4>
            <h4>
              24h price change: {crypto.market_data.price_change_24h.toFixed(2)}{" "}
              ({crypto.market_data.price_change_percentage_24h.toFixed(2)}%)
            </h4>
            <h4>
              Total supply: {crypto.market_data.total_supply?.toLocaleString() || "N/A"}
            </h4>
            <h4>
              All-Time High: {crypto.market_data.ath.usd.toLocaleString()} on{" "}
              {new Date(crypto.market_data.ath_date.usd).toLocaleDateString()}
            </h4>
            <h4>
              All-Time Low: {crypto.market_data.atl.usd.toLocaleString()} on{" "}
              {new Date(crypto.market_data.atl_date.usd).toLocaleDateString()}
            </h4>
            <h4>
              Last updated:{" "}
              {new Date(crypto.market_data.last_updated).toLocaleDateString()}
            </h4>
          </div>
          <CoinChart coinId={crypto.id} />
          <div className="coin-details-links">
            {crypto.links.homepage[0] && (
              <p>
                🌐{" "}
                <a
                  href={crypto.links.homepage[0]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Website
                </a>
              </p>
            )}
            {crypto.links.blockchain_site[0] && (
              <p>
                🔗{" "}
                <a
                  href={crypto.links.blockchain_site[0]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Blockchain Explorer
                </a>
              </p>
            )}
            {crypto.categories && crypto.categories.length > 0 && (
              <p>
                Categories: {
                  showAllCategories 
                    ? crypto.categories.join(", ")
                    : crypto.categories.slice(0, 5).join(", ")
                }
                {crypto.categories.length > 5 && (
                  <span 
                    style={{ color: "#007bff", cursor: "pointer", marginLeft: "5px" }}
                    onClick={() => setShowAllCategories(!showAllCategories)}
                  >
                    {showAllCategories 
                      ? " ...show less" 
                      : ` ...more (${crypto.categories.length - 5} additional)`
                    }
                  </span>
                )}
              </p>
            )}
          </div>
        </>
      )}
      {!error && !isLoading && !crypto && <p>No data Found</p>}
    </div>
  );
}

export default CoinDetailPage;
