import { useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Cpu,
  Droplets,
  Info,
  Power,
  Save,
  SlidersHorizontal,
  X,
} from 'lucide-react'

const STORAGE_KEY = 'smart-plant-care-local-settings'

const DEFAULT_SETTINGS = {
  minMoisture: 40,
  maxMoisture: 75,
  savedAt: null,
}

function loadLocalSettings() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_SETTINGS

    const parsed = JSON.parse(raw)
    const min = Number(parsed?.minMoisture)
    const max = Number(parsed?.maxMoisture)

    if (
      Number.isFinite(min) &&
      Number.isFinite(max) &&
      min >= 0 &&
      max <= 100 &&
      min < max
    ) {
      return {
        minMoisture: min,
        maxMoisture: max,
        savedAt: typeof parsed.savedAt === 'string' ? parsed.savedAt : null,
      }
    }
  } catch {
    // Abaikan jika penyimpanan lokal tidak tersedia atau datanya tidak valid
  }

  return DEFAULT_SETTINGS
}

function validateThresholds(minRaw, maxRaw) {
  const errors = {}
  const minTrimmed = String(minRaw).trim()
  const maxTrimmed = String(maxRaw).trim()

  const minVal = minTrimmed === '' ? Number.NaN : Number(minTrimmed)
  const maxVal = maxTrimmed === '' ? Number.NaN : Number(maxTrimmed)

  if (!Number.isFinite(minVal)) {
    errors.minMoisture = 'Batas kelembapan minimum wajib diisi dengan angka.'
  } else if (minVal < 0 || minVal > 100) {
    errors.minMoisture =
      'Batas kelembapan minimum harus berada pada rentang 0% hingga 100%.'
  }

  if (!Number.isFinite(maxVal)) {
    errors.maxMoisture = 'Batas kelembapan maksimum wajib diisi dengan angka.'
  } else if (maxVal < 0 || maxVal > 100) {
    errors.maxMoisture =
      'Batas kelembapan maksimum harus berada pada rentang 0% hingga 100%.'
  }

  if (!errors.minMoisture && !errors.maxMoisture && minVal >= maxVal) {
    errors.relation =
      'Batas kelembapan minimum harus lebih kecil daripada batas kelembapan maksimum.'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    minVal,
    maxVal,
  }
}

const SYSTEM_INFO_ROWS = [
  {
    label: 'Perangkat Utama',
    value: 'ESP32 (Mikrokontroler Wi-Fi)',
    icon: Cpu,
  },
  {
    label: 'Mode Penyiraman',
    value: 'Otomatis oleh ESP32 (tanpa kontrol manual web)',
    icon: Power,
  },
  {
    label: 'Interval Pembacaan Rencana',
    value: 'Setiap 1 menit (60 detik)',
    icon: SlidersHorizontal,
  },
  {
    label: 'Penyimpanan Pengaturan',
    value: 'Lokal di browser (Supabase belum terhubung)',
    icon: Info,
  },
]

function SettingsPage() {
  const [savedSettings, setSavedSettings] = useState(loadLocalSettings)
  const [minInput, setMinInput] = useState(() =>
    String(savedSettings.minMoisture),
  )
  const [maxInput, setMaxInput] = useState(() =>
    String(savedSettings.maxMoisture),
  )
  const [errors, setErrors] = useState({})
  const [notification, setNotification] = useState(null)

  const handleMinChange = (event) => {
    setMinInput(event.target.value)
    if (errors.minMoisture || errors.relation) {
      setErrors((prev) => ({
        ...prev,
        minMoisture: undefined,
        relation: undefined,
      }))
    }
    if (notification) setNotification(null)
  }

  const handleMaxChange = (event) => {
    setMaxInput(event.target.value)
    if (errors.maxMoisture || errors.relation) {
      setErrors((prev) => ({
        ...prev,
        maxMoisture: undefined,
        relation: undefined,
      }))
    }
    if (notification) setNotification(null)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const result = validateThresholds(minInput, maxInput)
    if (!result.isValid) {
      setErrors(result.errors)
      setNotification({
        type: 'error',
        title: 'Validasi Pengaturan Gagal',
        message:
          result.errors.relation ||
          result.errors.minMoisture ||
          result.errors.maxMoisture,
      })
      return
    }

    const updated = {
      minMoisture: result.minVal,
      maxMoisture: result.maxVal,
      savedAt: new Date().toLocaleString('id-ID', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch {
      // Tetap lanjutkan pembaruan state lokal jika localStorage dibatasi
    }

    setSavedSettings(updated)
    setErrors({})
    setNotification({
      type: 'success',
      title: 'Pengaturan Disimpan Secara Lokal',
      message: `Ambang batas berhasil divalidasi (${updated.minMoisture}% – ${updated.maxMoisture}%) dan disimpan di browser. Pengaturan ini belum dikirim ke database Supabase.`,
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-900">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
        <div>
          <p className="font-semibold">
            Mode Pengaturan Lokal (Belum Terhubung ke Supabase)
          </p>
          <p className="mt-0.5 text-xs text-emerald-800">
            Perubahan batas kelembapan saat ini divalidasi dan disimpan secara
            lokal di browser. Sinkronisasi ke database Supabase dan ESP32 akan
            diaktifkan pada tahap integrasi database.
          </p>
        </div>
      </div>

      {notification && (
        <div
          role="alert"
          className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-sm ${
            notification.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-rose-200 bg-rose-50 text-rose-900'
          }`}
        >
          <div className="flex items-start gap-3">
            {notification.type === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            )}
            <div>
              <p className="font-semibold">{notification.title}</p>
              <p className="mt-0.5 text-xs opacity-90">
                {notification.message}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setNotification(null)}
            className="rounded-md p-1 opacity-70 hover:bg-black/5 hover:opacity-100"
            aria-label="Tutup notifikasi"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Pengaturan Ambang Batas Kelembapan Tanah
              </h2>
              <p className="text-xs text-slate-500">
                Tentukan batas minimum dan maksimum kelembapan (%) sebagai acuan
                penyiraman otomatis.
              </p>
            </div>

            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
              Nilai lokal: {savedSettings.minMoisture}% –{' '}
              {savedSettings.maxMoisture}%
            </span>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="min-moisture"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Batas Kelembapan Minimum (%)
                </label>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Nilai batas bawah saat tanah mulai dianggap kering (0–100%).
                </p>
                <div className="relative mt-2">
                  <input
                    id="min-moisture"
                    type="number"
                    min={0}
                    max={100}
                    step={1}
                    value={minInput}
                    onChange={handleMinChange}
                    aria-invalid={Boolean(
                      errors.minMoisture || errors.relation,
                    )}
                    className={`w-full rounded-lg border px-3 py-2.5 pr-9 text-sm font-medium text-slate-900 focus:outline-none ${
                      errors.minMoisture || errors.relation
                        ? 'border-rose-300 bg-rose-50/40 focus:border-rose-500'
                        : 'border-slate-200 bg-slate-50 focus:border-emerald-500 focus:bg-white'
                    }`}
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                    %
                  </span>
                </div>
                {errors.minMoisture && (
                  <p className="mt-1.5 text-xs text-rose-600">
                    {errors.minMoisture}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="max-moisture"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Batas Kelembapan Maksimum (%)
                </label>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Nilai batas atas saat tanah sudah cukup lembap/basah
                  (0–100%).
                </p>
                <div className="relative mt-2">
                  <input
                    id="max-moisture"
                    type="number"
                    min={0}
                    max={100}
                    step={1}
                    value={maxInput}
                    onChange={handleMaxChange}
                    aria-invalid={Boolean(
                      errors.maxMoisture || errors.relation,
                    )}
                    className={`w-full rounded-lg border px-3 py-2.5 pr-9 text-sm font-medium text-slate-900 focus:outline-none ${
                      errors.maxMoisture || errors.relation
                        ? 'border-rose-300 bg-rose-50/40 focus:border-rose-500'
                        : 'border-slate-200 bg-slate-50 focus:border-emerald-500 focus:bg-white'
                    }`}
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                    %
                  </span>
                </div>
                {errors.maxMoisture && (
                  <p className="mt-1.5 text-xs text-rose-600">
                    {errors.maxMoisture}
                  </p>
                )}
              </div>
            </div>

            {errors.relation && (
              <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                {errors.relation}
              </p>
            )}

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                <Droplets className="h-4 w-4 text-emerald-700" />
                <span>
                  Hubungan Ambang Batas dengan Penyiraman Otomatis ESP32
                </span>
              </div>
              <ul className="mt-2.5 space-y-1.5 text-xs text-slate-600">
                <li>
                  •{' '}
                  <span className="font-semibold text-rose-700">
                    Di bawah {savedSettings.minMoisture}% (Kering):
                  </span>{' '}
                  ESP32 mengaktifkan relay dan pompa air secara otomatis untuk
                  menyiram tanaman.
                </li>
                <li>
                  •{' '}
                  <span className="font-semibold text-emerald-700">
                    Antara {savedSettings.minMoisture}% –{' '}
                    {savedSettings.maxMoisture}% (Normal):
                  </span>{' '}
                  Kelembapan tanah berada pada rentang ideal, pompa dalam kondisi
                  siaga/mati.
                </li>
                <li>
                  •{' '}
                  <span className="font-semibold text-amber-700">
                    Di atas {savedSettings.maxMoisture}% (Basah):
                  </span>{' '}
                  Kadar air sudah tinggi, penyiraman otomatis dihentikan atau
                  tidak dijalankan agar tanaman tidak kelebihan air.
                </li>
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center">
              <p className="text-xs text-slate-500">
                {savedSettings.savedAt
                  ? `Terakhir disimpan secara lokal: ${savedSettings.savedAt}`
                  : 'Menggunakan nilai bawaan lokal (belum ada perubahan disimpan).'}
              </p>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
              >
                <Save className="h-4 w-4" />
                <span>Simpan Pengaturan</span>
              </button>
            </div>
          </form>
        </section>

        <section className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Informasi Perangkat & Sistem
            </h2>
            <p className="text-xs text-slate-500">
              Ringkasan konfigurasi perangkat keras dan mode operasi sistem
            </p>

            <dl className="mt-5 divide-y divide-slate-100">
              {SYSTEM_INFO_ROWS.map((row) => {
                const RowIcon = row.icon
                return (
                  <div key={row.label} className="py-3 first:pt-0 last:pb-0">
                    <dt className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <RowIcon className="h-4 w-4 text-slate-400" />
                      <span>{row.label}</span>
                    </dt>
                    <dd className="mt-1 pl-6 text-xs font-semibold text-slate-800">
                      {row.value}
                    </dd>
                  </div>
                )
              })}
            </dl>
          </div>

          <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600">
            Sistem tidak menyediakan tombol kontrol pompa manual di website.
            Seluruh proses penyiraman dikendalikan otomatis oleh ESP32
            berdasarkan ambang batas yang ditetapkan.
          </div>
        </section>
      </div>
    </div>
  )
}

export default SettingsPage
