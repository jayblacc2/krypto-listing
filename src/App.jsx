import { useState, useEffect } from "react";
import { Routes, Route } from "react-router";
import HomePage from "./pages/home";
import AboutPage from "./pages/about";
import Header from "./components/Header";
import NotFound from "./pages/not-found";
import CoinDetailPage from "./pages/coin-detail";

const API_URL = import.meta.env.VITE_API_URL;
function App() {
  const [cryptos, setCryptos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pageLimit, setPageLimit] = useState(10);
  const [filter, setFilter] = useState("");
  const [sortBy, setSortBy] = useState("market_cap_desc");

  useEffect(() => {
    const fetchCryptos = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(
          `${API_URL}&order=market_cap_desc&per_page=${pageLimit}&page=1&sparkline=false`
        );
        if (!res.ok) {
          throw new Error("Cryptos not available");
        }
        const data = await res.json();
        setCryptos(data);
        setIsLoading(false);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCryptos();
  }, [pageLimit]);

  return (
    <div>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              cryptos={cryptos}
              pageLimit={pageLimit}
              setPageLimit={setPageLimit}
              sortBy={sortBy}
              setSortBy={setSortBy}
              filter={filter}
              setFilter={setFilter}
              error={error}
              isLoading={isLoading}
            />
          }
        />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/coin/:id" element={<CoinDetailPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

const style = {
  app: {
    marginTop: "20px",
  },
};
export default App;
