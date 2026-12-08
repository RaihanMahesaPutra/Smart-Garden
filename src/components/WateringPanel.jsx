import { useEffect, useState } from 'react'
import {
  AlertTriangle,
  Clock,
  FlaskConical,
  Power,
  Repeat,
  ShieldAlert,
  Sliders,
  Timer,
} from 'lucide-react'

/**
 * Panel informasi penyiraman otomatis & kontrol pompa manual (pendukung).
 * Saat ESP32 terputus, kontrol perangkat keras dinonaktifkan secara default
 * dan hanya dapat diuji melalui mode Simulasi DEMO yang diberi label jelas.
 */
function WateringPanel({
  summary,
  maxDurationSeconds = 15,
  minThreshold = 40,
  isDeviceConnected = false,
}) {
  const [isDemoControlEnabled, setIsDemoControlEnabled] = useState(false)
  const [isConfirming, setIsConfirming] = useState(false)
  const [isPumpRunning, setIsPumpRunning] = useState(false)
  const [remainingSeconds, setRemainingSeconds] = useState(maxDurationSeconds)
  const [todayCount, setTodayCount] = useState(summary.today_count)
  const [lastDuration, setLastDuration] = useState(
    summary.last_duration_seconds,
  )
  const [lastWateringAt, setLastWateringAt] = useState(summary.last_watering_at)

  const canOperateControl = isDeviceConnected || isDemoControlEnabled

  const completeWateringSession = (elapsedSeconds) => {
    setIsPumpRunning(false)
    setRemainingSeconds(maxDurationSeconds)
    if (elapsedSeconds > 0) {
      setTodayCount((prev) => prev + 1)
      setLastDuration(elapsedSeconds)
      setLastWateringAt('Baru saja (Simulasi DEMO)')
    }
  }

  useEffect(() => {
    if (!isPumpRunning) return undefined

    const timerId = window.setTimeout(() => {
      if (remainingSeconds <= 1) {
        setIsPumpRunning(false)
        setRemainingSeconds(maxDurationSeconds)
        setTodayCount((prev) => prev + 1)
        setLastDuration(maxDurationSeconds)
        setLastWateringAt('Baru saja (Simulasi DEMO)')
      } else {
        setRemainingSeconds((prev) => prev - 1)
      }
    }, 1000)

    return () => window.clearTimeout(timerId)
  }, [isPumpRunning, remainingSeconds, maxDurationSeconds])

  const handleToggleDemoControl = () => {
    if (isDemoControlEnabled && isPumpRunning) {
      const elapsed = maxDurationSeconds - remainingSeconds
      completeWateringSession(elapsed)
    }
    setIsConfirming(false)
    setIsDemoControlEnabled((prev) => !prev)
  }

  const handleRequestTurnOn = () => {
    if (!canOperateControl || isPumpRunning) return
    setIsConfirming(true)
  }

  const handleConfirmTurnOn = () => {
    if (!canOperateControl) return
    setIsConfirming(false)
    setRemainingSeconds(maxDurationSeconds)
    setIsPumpRunning(true)
  }

  const handleTurnOff = () => {
    if (!isPumpRunning) return
    const elapsed = Math.max(1, maxDurationSeconds - remainingSeconds)
    completeWateringSession(elapsed)
  }

  const currentStatusLabel = isPumpRunning
    ? isDeviceConnected
      ? 'Aktif'
      : 'Aktif (DEMO)'
    : summary.pump_status

  const currentModeLabel = isPumpRunning
    ? isDeviceConnected
      ? 'Manual'
      : 'Manual (DEMO)'
    : summary.mode

  const wateringRows = [
    {
      label: 'Status Pompa',
      value: isPumpRunning
        ? `${currentStatusLabel} • ${remainingSeconds}d`
        : currentStatusLabel,
      icon: Power,
      active: isPumpRunning,
    },
    {
      label: 'Mode Penyiraman',
      value: currentModeLabel,
      icon: Sliders,
    },
    {
      label: 'Penyiraman Terakhir',
      value: lastWateringAt,
      icon: Clock,
    },
    {
      label: 'Jumlah Hari Ini',
      value: `${todayCount} kali`,
      icon: Repeat,
    },
    {
      label: 'Durasi Terakhir',
      value: `${lastDuration} detik`,
      icon: Timer,
    },
  ]

  return (
    <section
      aria-label="Informasi penyiraman dan kontrol pompa"
      className="flex flex-col justify-between rounded-2xl border border-[#2D6A4F]/14 bg-gradient-to-b from-[#F2F8F3]/95 to-[#E5F0E8]/90 p-4 shadow-[0_4px_18px_rgba(27,67,50,0.05)] transition-shadow duration-300 sm:p-6 md:hover:shadow-[0_8px_24px_rgba(27,67,50,0.08)] lg:col-span-6"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold text-[#1B4332] sm:text-base">
                Informasi Penyiraman
              </h2>
              <span className="rounded-md border border-amber-200 bg-amber-50/90 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-amber-800 sm:px-2 sm:text-[11px]">
                DEMO
              </span>
            </div>
            <p className="mt-0.5 hidden text-xs text-[#556B5E] sm:block">
              Fitur pendukung • Otomatis di bawah {minThreshold}% (maks.{' '}
              {maxDurationSeconds} detik)
            </p>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold sm:text-xs ${
              isPumpRunning
                ? 'border-emerald-300 bg-emerald-100 text-emerald-900'
                : 'border-[#2D6A4F]/15 bg-white/85 text-[#4E6355]'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isPumpRunning ? 'animate-pulse bg-emerald-600' : 'bg-slate-400'
              }`}
            />
            {isPumpRunning ? `Aktif (${remainingSeconds}d)` : 'Standby'}
          </span>
        </div>

        {/* Ringkasan ringkas untuk mobile */}
        <div className="space-y-2 sm:hidden">
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-[#2D6A4F]/12 bg-white/85 p-2.5 text-center">
              <p className="text-[11px] text-[#5A6F62]">Status</p>
              <p className="mt-0.5 text-xs font-bold text-[#1B4332]">
                {isPumpRunning ? 'Aktif' : 'Standby'}
              </p>
            </div>
            <div className="rounded-xl border border-[#2D6A4F]/12 bg-white/85 p-2.5 text-center">
              <p className="text-[11px] text-[#5A6F62]">Mode</p>
              <p className="mt-0.5 text-xs font-bold text-[#1B4332]">
                {isPumpRunning ? 'Manual' : summary.mode}
              </p>
            </div>
            <div className="rounded-xl border border-[#2D6A4F]/12 bg-white/85 p-2.5 text-center">
              <p className="text-[11px] text-[#5A6F62]">Hari Ini</p>
              <p className="mt-0.5 text-xs font-bold text-[#1B4332]">
                {todayCount} kali
              </p>
            </div>
          </div>
          <p className="text-[11px] text-[#52685B]">
            Terakhir: <strong className="text-[#1B4332]">{lastWateringAt}</strong>{' '}
            ({lastDuration} detik)
          </p>
        </div>

        {/* Daftar lengkap untuk tablet & desktop */}
        <dl className="hidden divide-y divide-[#2D6A4F]/10 sm:block">
          {wateringRows.map((row) => {
            const RowIcon = row.icon
            return (
              <div
                key={row.label}
                className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
              >
                <dt className="flex items-center gap-2.5 text-[13px] font-medium text-[#4F6357]">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/85 text-[#2D6A4F] ring-1 ring-[#2D6A4F]/10">
                    <RowIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>{row.label}</span>
                </dt>
                <dd
                  className={`text-right text-[13px] font-semibold ${
                    row.active ? 'text-[#2D6A4F]' : 'text-[#1C2E23]'
                  }`}
                >
                  {row.value}
                </dd>
              </div>
            )
          })}
        </dl>

        {/* Kontrol Pompa Manual (Nonaktif saat ESP32 terputus, dapat diuji dalam mode Simulasi DEMO) */}
        <div className="rounded-xl border border-[#2D6A4F]/15 bg-white/85 p-3.5 shadow-[0_1px_4px_rgba(27,67,50,0.03)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#1B4332]">
                Kontrol Pompa Manual
              </p>
              <p className="text-[11px] text-[#5A6F62]">
                Batas nyala maksimal: {maxDurationSeconds} detik
              </p>
            </div>

            {!isDeviceConnected && (
              <button
                type="button"
                onClick={handleToggleDemoControl}
                aria-pressed={isDemoControlEnabled}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  isDemoControlEnabled
                    ? 'border-amber-300 bg-amber-100 text-amber-900'
                    : 'border-[#2D6A4F]/15 bg-[#F4F8F5] text-[#4E6355] hover:bg-[#E7F0EA]'
                }`}
              >
                <FlaskConical className="h-3 w-3" />
                {isDemoControlEnabled ? 'Simulasi DEMO: Aktif' : 'Uji Simulasi DEMO'}
              </button>
            )}
          </div>

          {!canOperateControl && (
            <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] text-slate-600">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
              <span>
                Kontrol hardware dinonaktifkan karena ESP32 terputus. Aktifkan{' '}
                <strong>Uji Simulasi DEMO</strong> untuk mencoba alur kontrol.
              </span>
            </div>
          )}

          {isConfirming && (
            <div
              role="alertdialog"
              aria-label="Konfirmasi menyalakan pompa"
              className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950"
            >
              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <div>
                  <p className="font-semibold">
                    Konfirmasi Nyalakan Pompa {!isDeviceConnected && '(DEMO)'}
                  </p>
                  <p className="mt-0.5 text-[11px] text-amber-900">
                    Pompa akan aktif selama maksimal {maxDurationSeconds} detik
                    lalu mati otomatis. Lanjutkan?
                  </p>
                </div>
              </div>
              <div className="mt-2.5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsConfirming(false)}
                  className="rounded-lg border border-amber-300 bg-white px-3 py-1 text-[11px] font-semibold text-amber-900 hover:bg-amber-100/60"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleConfirmTurnOn}
                  className="rounded-lg bg-[#2D6A4F] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#1B4332]"
                >
                  Ya, Nyalakan
                </button>
              </div>
            </div>
          )}

          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleRequestTurnOn}
              disabled={!canOperateControl || isPumpRunning}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#2D6A4F] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1B4332] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
            >
              <Power className="h-3.5 w-3.5" />
              <span>Nyalakan Pompa</span>
            </button>

            <button
              type="button"
              onClick={handleTurnOff}
              disabled={!canOperateControl || !isPumpRunning}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400"
            >
              <Power className="h-3.5 w-3.5" />
              <span>Matikan Pompa</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WateringPanel
