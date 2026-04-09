import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ParticleBackground from "./components/ParticleBackground";
import "./App.css";

// ============================================================
//  Remplacez par votre clé API OpenWeatherMap
// ============================================================
const API_KEY = "92ba3684dca5ce7d6d7179e5f8692f51";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// Mappe les conditions météo à un thème visuel
export const getWeatherTheme = (weatherMain) => {
  const themes = {
    Clear:        { key: "sunny",   label: "Ensoleillé",  gradient: "135deg, #f7971e, #ffd200, #f7971e" },
    Clouds:       { key: "cloudy",  label: "Nuageux",     gradient: "135deg, #485563, #29323c, #485563" },
    Rain:         { key: "rainy",   label: "Pluvieux",    gradient: "135deg, #1a1a2e, #16213e, #0f3460" },
    Drizzle:      { key: "rainy",   label: "Bruine",      gradient: "135deg, #1a1a2e, #16213e, #0f3460" },
    Thunderstorm: { key: "stormy",  label: "Orageux",     gradient: "135deg, #0f0c29, #302b63, #24243e" },
    Snow:         { key: "snowy",   label: "Neigeux",     gradient: "135deg, #e0eafc, #a8c0ff, #e0eafc" },
    Mist:         { key: "foggy",   label: "Brumeux",     gradient: "135deg, #606c88, #3f4c6b, #606c88" },
    Fog:          { key: "foggy",   label: "Brouillard",  gradient: "135deg, #606c88, #3f4c6b, #606c88" },
    Haze:         { key: "foggy",   label: "Brume sèche", gradient: "135deg, #606c88, #3f4c6b, #606c88" },
  };
  return themes[weatherMain] || { key: "default", label: "Ciel", gradient: "135deg, #0f2027, #203a43, #2c5364" };
};

function App() {
  const [city, setCity]       = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");
  const [theme, setTheme]     = useState({ key: "default", gradient: "135deg, #0f2027, #203a43, #2c5364" });
  const [cardVisible, setCardVisible] = useState(false);

  // Met à jour le gradient CSS de fond quand le thème change
  useEffect(() => {
    document.documentElement.style.setProperty("--bg-gradient", theme.gradient);
  }, [theme]);

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Veuillez entrer le nom d'une ville.");
      return;
    }
    setLoading(true);
    setError("");
    setCardVisible(false); // Masque la carte pour re-animer
    setWeather(null);

    try {
      const res = await fetch(
        `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=fr`
      );
      if (!res.ok) {
        if (res.status === 404) throw new Error("Ville introuvable. Vérifiez l'orthographe.");
        if (res.status === 401) throw new Error("Clé API invalide. Vérifiez App.jsx.");
        throw new Error(`Erreur serveur (${res.status}).`);
      }
      const data = await res.json();
      const newTheme = getWeatherTheme(data.weather[0].main);
      setTheme(newTheme);
      setWeather(data);
      // Délai pour que l'animation d'entrée se joue après le rendu
      setTimeout(() => setCardVisible(true), 50);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") fetchWeather();
  };

  return (
    <div className={`app theme-${theme.key}`}>
      {/* Fond animé avec particules */}
      <ParticleBackground themeKey={theme.key} />

      {/* Navbar */}
      <Navbar themeLabel={theme.label} hasWeather={!!weather} />

      {/* Contenu principal */}
      <main className="app-main">
        <div className="hero-section">
          <h1 className="hero-title">
            <span className="hero-title-line1">Météo</span>
            <span className="hero-title-line2">en temps réel</span>
          </h1>
          <p className="hero-subtitle">Entrez une ville pour connaître les conditions météo actuelles</p>
        </div>

        <SearchBar
          city={city}
          setCity={setCity}
          onSearch={fetchWeather}
          onKeyDown={handleKeyDown}
          loading={loading}
        />

        {/* Erreur */}
        {error && (
          <div className="error-box" role="alert">
            <span className="error-icon">✕</span>
            <span>{error}</span>
          </div>
        )}

        {/* Chargement */}
        {loading && (
          <div className="loading-box">
            <div className="loading-rings">
              <div /><div /><div />
            </div>
            <p>Récupération des données...</p>
          </div>
        )}

        {/* Carte météo */}
        {weather && !loading && (
          <WeatherCard weather={weather} visible={cardVisible} />
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <span>Propulsé par OpenWeatherMap</span>
        <span className="footer-dot">·</span>
        <span>Données actualisées en temps réel</span>
      </footer>
    </div>
  );
}

export default App;
