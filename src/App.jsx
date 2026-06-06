import { useState, useEffect } from "react";
import axios from "axios";

const CURRENCIES = [
  { code: "USD", name: "Dollar américain", flag: "🇺🇸" },
  { code: "EUR", name: "Euro", flag: "🇪🇺" },
  { code: "XOF", name: "Franc CFA", flag: "🌍" },
  { code: "MAD", name: "Dirham marocain", flag: "🇲🇦" },
  { code: "GBP", name: "Livre sterling", flag: "🇬🇧" },
  { code: "CNY", name: "Yuan chinois", flag: "🇨🇳" },
];

export default function App() {
  const [amount, setAmount] = useState(100000);
  const [rates, setRates] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdate, setLastUpdate] = useState("");

  useEffect(() => {
    const fetchRates = async () => {
      try {
        const res = await axios.get(
          "https://api.exchangerate-api.com/v4/latest/USD"
        );
        const usdToGnf = 8650;
        const newRates = {};
        CURRENCIES.forEach((c) => {
          newRates[c.code] = res.data.rates[c.code] / usdToGnf;
        });
        setRates(newRates);
        setLastUpdate(new Date().toLocaleTimeString("fr-FR"));
        setLoading(false);
      } catch (err) {
        setError("Impossible de charger les taux. Vérifiez votre connexion.");
        setLoading(false);
      }
    };
    fetchRates();
  }, []);

  const convert = (code) => {
    if (!rates[code]) return "...";
    return (amount * rates[code]).toLocaleString("fr-FR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #CE1126 0%, #1a1a1a 50%, #009460 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Segoe UI', sans-serif",
      padding: "20px"
    }}>
      <div style={{
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(20px)",
        borderRadius: "24px",
        padding: "40px",
        width: "100%",
        maxWidth: "500px",
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 25px 50px rgba(0,0,0,0.4)"
      }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ fontSize: "48px", marginBottom: "8px" }}>🇬🇳</div>
          <h1 style={{ color: "white", fontSize: "24px", margin: "0 0 8px" }}>
            Convertisseur GNF
          </h1>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", margin: 0 }}>
            Franc Guinéen vers devises internationales
          </p>
        </div>

        {/* Input */}
        <div style={{ marginBottom: "28px" }}>
          <label style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px", display: "block", marginBottom: "8px" }}>
            Montant en GNF
          </label>
          <div style={{ position: "relative" }}>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              style={{
                width: "100%",
                padding: "16px 60px 16px 16px",
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "12px",
                color: "white",
                fontSize: "20px",
                fontWeight: "bold",
                outline: "none",
                boxSizing: "border-box"
              }}
            />
            <span style={{
              position: "absolute", right: "16px", top: "50%",
              transform: "translateY(-50%)", color: "#FCD116",
              fontWeight: "bold", fontSize: "16px"
            }}>GNF</span>
          </div>
        </div>

        {/* Results */}
        {loading && (
          <div style={{ textAlign: "center", color: "rgba(255,255,255,0.6)", padding: "20px" }}>
            Chargement des taux...
          </div>
        )}

        {error && (
          <div style={{
            background: "rgba(206,17,38,0.3)", border: "1px solid #CE1126",
            borderRadius: "12px", padding: "16px", color: "white",
            textAlign: "center", marginBottom: "16px"
          }}>
            {error}
          </div>
        )}

        {!loading && !error && (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {CURRENCIES.map((c) => (
              <div key={c.code} style={{
                background: "rgba(255,255,255,0.07)",
                borderRadius: "12px", padding: "16px",
                display: "flex", justifyContent: "space-between",
                alignItems: "center",
                border: "1px solid rgba(255,255,255,0.08)",
                transition: "background 0.2s"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ fontSize: "24px" }}>{c.flag}</span>
                  <div>
                    <div style={{ color: "white", fontWeight: "bold" }}>{c.code}</div>
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px" }}>{c.name}</div>
                  </div>
                </div>
                <div style={{ color: "#FCD116", fontWeight: "bold", fontSize: "18px" }}>
                  {convert(c.code)}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        {lastUpdate && (
          <p style={{
            textAlign: "center", color: "rgba(255,255,255,0.3)",
            fontSize: "12px", marginTop: "20px", marginBottom: 0
          }}>
            Mis à jour à {lastUpdate} · Taux approximatifs
          </p>
        )}
      </div>
    </div>
  );
}