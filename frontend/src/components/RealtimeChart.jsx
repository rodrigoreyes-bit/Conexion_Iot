import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

export default function RealtimeChart({ history }) {

  // Ordenamos las lecturas desde la más antigua
  // hasta la más reciente.
  const datos = [...history].reverse().map((lectura) => ({
    hora: new Date(lectura.timestamp).toLocaleTimeString(),
    temperatura: lectura.temperatura,
    humedad: lectura.humedad,
    agua: lectura.nivelAguaPct
  }));

  // Configuración de los tres gráficos
  const graficos = [
    {
      titulo: 'Temperatura',
      variable: 'temperatura',
      color: '#ef449a',
      nombre: 'Temperatura (°C)',
      dominio: [0, 'auto'],
      tipo: 'monotone'
    },
    {
      titulo: 'Humedad',
      variable: 'humedad',
      color: '#22c55e',
      nombre: 'Humedad (%)',
      dominio: [0, 100],
      tipo: 'monotone'
    },
    {
      titulo: 'Nivel de agua',
      variable: 'agua',
      color: '#3b82f6',
      nombre: 'Nivel de agua (%)',
      dominio: [0, 100],
      tipo: 'stepAfter'
    }
  ];

  return (
    <section className="chart-section">
      <h2>Gráficos en tiempo real</h2>

      <div className="charts-grid">

        {graficos.map((grafico) => (
          <div
            className="chart-container"
            key={grafico.variable}
          >
            <h3
              className="chart-title"
              style={{ color: grafico.color }}
            >
              {grafico.titulo}
            </h3>

            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={datos}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="hora" />
                <YAxis domain={grafico.dominio} />

                <Tooltip />
                <Legend />

                <Line
                  type={grafico.tipo}
                  dataKey={grafico.variable}
                  stroke={grafico.color}
                  strokeWidth={3}
                  name={grafico.nombre}
                  dot={{ r: 4 }}
                  isAnimationActive={false}
                />

              </LineChart>
            </ResponsiveContainer>
          </div>
        ))}

      </div>
    </section>
  );
}