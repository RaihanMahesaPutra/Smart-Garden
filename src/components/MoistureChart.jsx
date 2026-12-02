import { BarChart3 } from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

/**
 * Komponen grafik riwayat kelembapan tanah berbasis Recharts.
 * Menampilkan status kosong secara jujur apabila belum ada data sensor.
 */
function MoistureChart({ data = [] }) {
  const hasData = Array.isArray(data) && data.length > 0

  return (
    <section className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Grafik Kelembapan Tanah
          </h2>
          <p className="text-xs text-slate-500">
            Riwayat pembacaan sensor kelembapan tanah (%) berdasarkan waktu
          </p>
        </div>

        <span className="inline-flex w-fit items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
          {hasData ? `${data.length} titik data` : 'Belum ada data'}
        </span>
      </div>

      <div className="relative mt-5 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 12, left: -16, bottom: 0 }}
          >
            <defs>
              <linearGradient id="moistureFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#059669" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#059669" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="time"
              tick={{ fontSize: 12, fill: '#64748b' }}
              axisLine={{ stroke: '#cbd5e1' }}
              tickLine={false}
            />
            <YAxis
              domain={[0, 100]}
              unit="%"
              tick={{ fontSize: 12, fill: '#64748b' }}
              axisLine={{ stroke: '#cbd5e1' }}
              tickLine={false}
            />
            <Tooltip
              formatter={(value) => [`${value}%`, 'Kelembapan']}
              contentStyle={{
                borderRadius: '0.5rem',
                borderColor: '#e2e8f0',
                fontSize: '0.75rem',
              }}
            />
            <Area
              type="monotone"
              dataKey="moisture"
              stroke="#059669"
              strokeWidth={2}
              fill="url(#moistureFill)"
            />
          </AreaChart>
        </ResponsiveContainer>

        {!hasData && (
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-lg bg-white/80 px-4 text-center backdrop-blur-[1px]">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
              <BarChart3 className="h-5 w-5" />
            </div>
            <p className="mt-3 text-sm font-semibold text-slate-800">
              Belum ada data riwayat kelembapan
            </p>
            <p className="mt-1 max-w-sm text-xs text-slate-500">
              Grafik akan menampilkan perubahan kelembapan tanah secara bertahap
              setelah database Supabase dan ESP32 terhubung.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default MoistureChart
