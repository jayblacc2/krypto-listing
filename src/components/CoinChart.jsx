import { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Tooltip,
  LinearScale,
  CategoryScale,
  LineElement,
  PointElement,
  Legend,
  TimeScale,
  Filler,
} from "chart.js";
import "chartjs-adapter-date-fns";
import Spinner from "./Spinner";

ChartJS.register(
  TimeScale,
  LineElement,
  PointElement,
  Legend,
  CategoryScale,
  LinearScale,
  Tooltip,
  Filler
);
const API_URL = import.meta.env.VITE_COIN_ID;

function CoinChart({ coinId }) {
  const [chartData, setChartData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getCoinData = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(
          `${API_URL}/${coinId}/market_chart?vs_currency=usd&days=7`
        );
        if (!res.ok) {
          throw new Error("Failed to fetch coin data");
        }
        const data = await res.json();
        const prices = data.prices.map((price) => {
          return {
            x: price[0],
            y: price[1],
          };
        });

        const priceChart = {
          datasets: [
            {
              label: "Price (USD)",
              data: prices,
              fill: true,
              borderColor: "rgb(75, 192, 192)",
              backgroundColor: "rgba(119, 45, 238, 0.2)",
              pointRadius: 0,
              tension: 0.3,
            },
          ],
        };

        setChartData(priceChart);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    getCoinData();
  }, [coinId]);

  if (isLoading) {
    return (
      <div className="center">
        <Spinner color="#00ff88" size={40} />
      </div>
    );
  }

  if (!chartData) {
    return <div>No chart data available</div>;
  }

  return (
    <div style={{ marginTop: "30px" }}>
      <Line
        data={chartData}
        options={{
          responsive: true,
          plugins: {
            legend: { display: false },
            tooltip: { mode: "index", intersect: false },
          },
          scales: {
            x: {
              type: "time",
              time: {
                unit: "day",
              },
              ticks: {
                autoSkip: true,
                maxTicksLimit: 7,
              },
            },
            y: {
              ticks: {
                callback: (value) => `$${value.toLocaleString()}`,
              },
            },
          },
        }}
      />
    </div>
  );
}

export default CoinChart;
