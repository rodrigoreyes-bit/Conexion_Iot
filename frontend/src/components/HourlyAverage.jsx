
import { Thermometer } from './SensorCard.jsx';

export default function HourlyAverage({ hourly = [] }) {
  return (
    <section className="hourly-section">
      <h2>Promedio de temperatura por hora</h2>

      <div className="hourly-grid">
        {hourly.length === 0 ? (
          <p>No hay datos disponibles en las últimas 24 horas.</p>
        ) : (
          hourly.map((grupo) => (
            <div className="hourly-card" key={grupo.hora}>

              <div className="hourly-info">
                <span className="hourly-label">
                  {new Date(grupo.hora).toLocaleString('es-CL', {
                    day: '2-digit',
                    month: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false
                  })}
                </span>

                <span className="hourly-value">
                  {Number(grupo.temperatura).toFixed(2)} °C
                </span>

                <span className="hourly-count">
                  {grupo.n} lecturas
                </span>
              </div>

              <div className="hourly-thermometer">
                <Thermometer value={grupo.temperatura} />
              </div>

            </div>
          ))
        )}
      </div>
    </section>
  );
}
