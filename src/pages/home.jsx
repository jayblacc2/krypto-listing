import FilterInput from "../components/FilterInput";
import SortSelector from "../components/SortSelector";
import LimitSelector from "../components/LimitSelector";
import Spinner from "../components/Spinner";
import CoinCard from "../components/CoinCard";

const HomePage = ({
  cryptos,
  pageLimit,
  setPageLimit,
  sortBy,
  setSortBy,
  filter,
  setFilter,
  error,
  isLoading,
}) => {
  const filterCrypto = cryptos
    .filter((crypto) => {
      return (
        crypto.name.toLowerCase().includes(filter.toLocaleLowerCase()) ||
        crypto.symbol.toLowerCase().includes(filter.toLocaleLowerCase())
      );
    })
    .slice()
    .sort((a, b) => {
      switch (sortBy) {
        case "market_cap_desc":
          return b.market_cap - a.market_cap;
        case "market_cap_asc":
          return a.market_cap - b.market_cap;
        case "price_desc":
          return b.current_price - a.current_price;
        case "price_asc":
          return a.current_price - b.current_price;
        case "volume_desc":
          return (
            b.current_price_percentage_24h - a.current_price_percentage_24h
          );
        case "volume_asc":
          return (
            a.current_price_percentage_24h - b.current_price_percentage_24h
          );
        default:
          break;
      }
    });
  return (
    <div>
      <div className="top-controls">
        <FilterInput filter={filter} onFilterChange={setFilter} />
        <LimitSelector pageLimit={pageLimit} onPageLimit={setPageLimit} />
        <SortSelector sortBy={sortBy} onSortChange={setSortBy} />
      </div>

      {isLoading && (
        <div className="center">
          <Spinner size={70} color="#00ff88" />
        </div>
      )}
      {error && <div className="error center">🤔{error}</div>}
      {!isLoading && !error && (
        <main className="grid">
          {filterCrypto.length > 0 ? (
            filterCrypto.map((crypto) => (
              <CoinCard crypto={crypto} key={crypto.id} />
            ))
          ) : (
            <p
              className="no-results"
              style={{
                textAlign: "center",
                opacity: 0,
                animation: "fadeIn 0.5s ease-in forwards",
                transform: "translateY(20px)",
                transition: "transform 0.3s ease-out",
              }}
            >
              No cryptos found
            </p>
          )}
        </main>
      )}
    </div>
  );
};

export default HomePage;
