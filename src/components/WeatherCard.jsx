import { useEffect, useState } from "react";

// Anime un nombre de 0 jusqu'à sa valeur cible
function useCountUp(target, duration = 1000, visible = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setValue(target); clearInterval(timer); }
      else setValue(Math.round(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, visible]);
  return value;
}

function WeatherCard({ weather, visible }) {
  const {
    name,
    sys: { country },
    main: { temp, feels_like, humidity, temp_min, temp_max, pressure },
    weather: [{ description, icon }],
    wind: { speed },
    visibility,
  } = weather;

  const tempAnimated     = useCountUp(Math.round(temp), 1200, visible);
  const humidityAnimated = useCountUp(humidity, 1000, visible);
  const windAnimated     = useCountUp(Math.round(speed * 3.6), 1000, visible);

  const iconUrl = `https://openweathermap.org/img/wn/${icon}@4x.png`;
  const visibilityKm = visibility ? (visibility / 1000).toFixed(1) : "N/A";

  return (
    <div className={`weather-card ${visible ? "weather-card--visible" : ""}`}>

      {/* En-tête */}
      <div className="wc-header">
        <div className="wc-location">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{opacity:.7}}>
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="currentColor"/>
          </svg>
          <h2 className="wc-city">{name}</h2>
          <span className="wc-country">{country}</span>
        </div>
        <p className="wc-description">{description}</p>
      </div>

      {/* Température principale */}
      <div className="wc-main">
        <div className="wc-icon-wrap">
          <img src={iconUrl} alt={description} className="wc-icon" />
          <div className="wc-icon-glow" />
        </div>
        <div className="wc-temp-block">
          <div className="wc-temp">
            <span className="wc-temp-value">{tempAnimated}</span>
            <span className="wc-temp-unit">°C</span>
          </div>
          <div className="wc-temp-range">
            <span className="range-min">↓ {Math.round(temp_min)}°</span>
            <span className="range-sep" />
            <span className="range-max">↑ {Math.round(temp_max)}°</span>
          </div>
          <div className="wc-feels">Ressenti {Math.round(feels_like)}°C</div>
        </div>
      </div>

      {/* Grille de stats */}
      <div className="wc-stats">
        <StatCard
          icon={<HumidityIcon />}
          label="Humidité"
          value={humidityAnimated}
          unit="%"
          bar={humidity}
          visible={visible}
        />
        <StatCard
          icon={<WindIcon />}
          label="Vent"
          value={windAnimated}
          unit="km/h"
          bar={Math.min(Math.round(speed * 3.6), 100)}
          visible={visible}
        />
        <StatCard
          icon={<PressureIcon />}
          label="Pression"
          value={pressure}
          unit="hPa"
          visible={visible}
        />
        <StatCard
          icon={<VisibilityIcon />}
          label="Visibilité"
          value={visibilityKm}
          unit="km"
          visible={visible}
        />
      </div>
    </div>
  );
}

// Carte statistique individuelle avec barre de progression
function StatCard({ icon, label, value, unit, bar, visible }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div className="stat-body">
        <span className="stat-label">{label}</span>
        <div className="stat-value-row">
          <span className="stat-value">{value}</span>
          <span className="stat-unit">{unit}</span>
        </div>
        {bar !== undefined && (
          <div className="stat-bar-track">
            <div
              className="stat-bar-fill"
              style={{ width: visible ? `${bar}%` : "0%" }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

// Icônes SVG inline
const HumidityIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" fill="currentColor" opacity=".85"/>
  </svg>
);
const WindIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
const PressureIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
const VisibilityIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" strokeWidth="2"/>
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

export default WeatherCard;
