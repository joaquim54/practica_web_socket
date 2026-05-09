import { useEffect, useState } from "react";
import fotito_pa_cuando_se_presione from "./assets/fotito_pa_cuando_se_presione.gif";

const SOCKET_URL = "wss://ws-feed.exchange.coinbase.com";

const cryptos = [
  { symbol: "BTC-USD", name: "Bitcoin", icon: "₿" },
  { symbol: "ETH-USD", name: "Ethereum", icon: "◆" },
  { symbol: "SOL-USD", name: "Solana", icon: "◎" },
  { symbol: "DOGE-USD", name: "Dogecoin", icon: "🐶" },
  { symbol: "ADA-USD", name: "Cardano", icon: "₳" },
  { symbol: "AVAX-USD", name: "Avalanche", icon: "🔺" },
  { symbol: "LINK-USD", name: "Chainlink", icon: "🔗" },
  { symbol: "LTC-USD", name: "Litecoin", icon: "Ł" },
];

function App() {
  const [prices, setPrices] = useState({});
  const [connected, setConnected] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [selectedCrypto, setSelectedCrypto] = useState(null);


  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    const ws = new WebSocket(SOCKET_URL);

    ws.onopen = () => {
      console.log("Conectado al websocket");

      setConnected(true);

      ws.send(
        JSON.stringify({
          type: "subscribe",
          product_ids: cryptos.map((c) => c.symbol),
          channels: ["ticker"],
        })
      );
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.type !== "ticker") return;

      setPrices((prev) => ({
        ...prev,
        [data.product_id]: {
          price: Number(data.price),
          time: data.time,
        },
      }));
    };

    ws.onclose = () => {
      console.log("WebSocket cerrado");
      setConnected(false);
    };

    return () => {
      ws.close();
    };
  }, []);

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900 transition-colors dark:bg-slate-950 dark:text-white">
      <section className="mx-auto max-w-7xl px-4 py-8">
        <header className="mb-8 flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-xl dark:bg-slate-900 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-cyan-500">
              React + WebSocket
            </p>

            <h1 className="text-4xl font-black">
              Cryptos y weas
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 dark:bg-slate-800">
              <div
                className={`h-3 w-3 rounded-full ${
                  connected ? "bg-green-500" : "bg-red-500"
                }`}
              />

              <span className="font-semibold">
                {connected ? "Conectado" : "Desconectado"}
              </span>
            </div>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="rounded-xl bg-slate-200 px-4 py-2 font-bold transition hover:scale-105 dark:bg-slate-800"
            >
              {darkMode ? "☀️ Light" : "🌙 Dark"}
            </button>
          </div>
        </header>

        <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {cryptos.map((crypto) => {
            const data = prices[crypto.symbol];

            return (
              <article key={crypto.symbol}onClick={() => setSelectedCrypto(crypto)}
  
                className="cursor-pointer rounded-3xl bg-white p-6 shadow-xl transition hover:-translate-y-1 hover:shadow-2xl dark:bg-slate-900"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-black">
                      {crypto.name}
                    </h2>

                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {crypto.symbol}
                    </p>
                  </div>

                  <span className="text-4xl">
                    {crypto.icon}
                  </span>
                </div>

                <div className="mt-6">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Precio actual
                  </p>

                  <h3 className="mt-2 text-3xl font-black text-cyan-500">
                    {data
                      ? `$${data.price.toLocaleString()}`
                      : "Cargando..."}
                  </h3>
                </div>

                <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-700">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Última actualización
                  </p>

                  <p className="mt-1 font-semibold">
                    {data
                      ? new Date(data.time).toLocaleTimeString()
                      : "--:--:--"}
                  </p>
                </div>
              </article>
            );
          })}
        </section>
      </section>
      {selectedCrypto && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
    <div className="relative w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-2xl dark:bg-slate-900">
      
      <button
        onClick={() => setSelectedCrypto(null)}
        className="absolute right-4 top-4 text-2xl"
      >
        ✖
      </button>

      <h2 className="mb-4 text-3xl font-black">
        {selectedCrypto.name}
      </h2>

      <p className="mb-6 text-slate-500 dark:text-slate-400">
        El mercado ha hablado.
      </p>

      <img
        src={fotito_pa_cuando_se_presione}
        alt="Jesus bailando"
        className="mx-auto rounded-2xl"
      />

      <p className="mt-6 text-xl font-bold text-cyan-500">
        🚀 TO THE MOON 🚀
      </p>
    </div>
  </div>
)}
    </main>
  );
}

export default App;