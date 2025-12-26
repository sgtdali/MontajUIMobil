import { useMemo, useState } from 'react'

const initialTasks = [
  { id: 1, title: 'Montaj planini guncelle', done: false },
  { id: 2, title: 'Malzeme kontrolu', done: true },
  { id: 3, title: 'Saha notlarini paylas', done: false },
]

function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [draft, setDraft] = useState('')

  const stats = useMemo(() => {
    const total = tasks.length
    const done = tasks.filter((task) => task.done).length
    return { total, done, progress: total ? Math.round((done / total) * 100) : 0 }
  }, [tasks])

  const addTask = (event) => {
    event.preventDefault()
    const trimmed = draft.trim()
    if (!trimmed) return
    setTasks((prev) => [{ id: Date.now(), title: trimmed, done: false }, ...prev])
    setDraft('')
  }

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    )
  }

  const removeTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  return (
    <div className="relative min-h-screen overflow-hidden px-5 pb-8 pt-8">
      <div className="pointer-events-none absolute -right-16 top-12 h-40 w-40 rounded-full bg-coral/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-24 left-6 h-44 w-44 animate-float rounded-full bg-sun/40 blur-3xl" />

      <div className="mx-auto flex w-full max-w-md flex-col gap-5">
        <header className="space-y-3 text-ink">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-lagoon/70">
                MontajUI
              </p>
              <h1 className="text-3xl font-semibold">Pocket Planner</h1>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sun shadow-card">
              <span className="text-base font-semibold">GO</span>
            </div>
          </div>
          <p className="text-sm text-ink/70">
            Mobil sahada hizli planlama, offline calisir, tek ekran.
          </p>
        </header>

        <section className="grid grid-cols-3 gap-3 text-ink">
          <div className="rounded-2xl bg-white/80 p-4 shadow-card backdrop-blur">
            <p className="text-xs uppercase tracking-wide text-ink/60">Isler</p>
            <p className="text-2xl font-semibold">{stats.total}</p>
          </div>
          <div className="rounded-2xl bg-white/80 p-4 shadow-card backdrop-blur">
            <p className="text-xs uppercase tracking-wide text-ink/60">Tamam</p>
            <p className="text-2xl font-semibold">{stats.done}</p>
          </div>
          <div className="rounded-2xl bg-white/80 p-4 shadow-card backdrop-blur">
            <p className="text-xs uppercase tracking-wide text-ink/60">Ilerleme</p>
            <p className="text-2xl font-semibold">{stats.progress}%</p>
          </div>
        </section>

        <section className="rounded-3xl bg-white/80 p-5 shadow-card backdrop-blur">
          <form onSubmit={addTask} className="flex flex-col gap-3">
            <label className="text-sm font-medium text-ink">
              Bugun yeni is ekle
            </label>
            <div className="flex gap-3">
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Ornek: Kurulum kontrol listesi"
                className="flex-1 rounded-2xl border border-ink/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-lagoon"
                inputMode="text"
              />
              <button
                type="submit"
                className="rounded-2xl bg-ink px-4 py-3 text-sm font-semibold text-white transition hover:bg-ink/90"
              >
                Ekle
              </button>
            </div>
          </form>
        </section>

        <section className="rounded-3xl bg-white/80 p-5 shadow-card backdrop-blur">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-ink">Gunun listesi</h2>
            <span className="text-xs text-ink/60">Offline ready</span>
          </div>
          <div className="mt-4 space-y-3">
            {tasks.map((task, index) => (
              <div
                key={task.id}
                className="flex items-center justify-between rounded-2xl border border-transparent bg-mist/70 px-4 py-3 text-sm text-ink shadow-sm opacity-0 transition hover:border-lagoon/30 animate-fadeUp"
                style={{ animationDelay: `${index * 40}ms` }}
              >
                <button
                  onClick={() => toggleTask(task.id)}
                  className="flex items-center gap-3 text-left"
                >
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                      task.done
                        ? 'border-lagoon bg-lagoon text-white'
                        : 'border-ink/30 bg-white'
                    }`}
                  >
                    {task.done ? 'OK' : ''}
                  </span>
                  <span className={task.done ? 'text-ink/40 line-through' : ''}>
                    {task.title}
                  </span>
                </button>
                <button
                  onClick={() => removeTask(task.id)}
                  className="text-xs font-semibold text-coral"
                  aria-label="Sil"
                >
                  Sil
                </button>
              </div>
            ))}
          </div>
        </section>

        <nav className="grid grid-cols-3 gap-2 rounded-2xl bg-ink px-4 py-3 text-xs font-semibold text-mist">
          <button className="flex flex-col items-center gap-1 rounded-xl bg-white/10 py-2">
            <span>H</span>
            Bugun
          </button>
          <button className="flex flex-col items-center gap-1 rounded-xl py-2 opacity-70">
            <span>C</span>
            Takvim
          </button>
          <button className="flex flex-col items-center gap-1 rounded-xl py-2 opacity-70">
            <span>P</span>
            Profil
          </button>
        </nav>
      </div>
    </div>
  )
}

export default App
