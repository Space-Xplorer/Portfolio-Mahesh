import { homeStats } from '@/content/stats'

export default function StatStrip() {
  const stats = homeStats.filter((stat) => stat.enabled)
  if (stats.length === 0) return null

  return (
    <section className="stat-strip" aria-label="Selected figures">
      <div className="shell">
        <ul className="stat-strip__list">
          {stats.map((stat) => (
            <li key={stat.label}>
              <span className="stat-strip__value">{stat.value}</span>
              <span className="stat-strip__label">
                {stat.label}
                {stat.selfReported ? ' (self-reported)' : ''}
              </span>
            </li>
          ))}
        </ul>
        <p className="stat-strip__caption">Figures marked self-reported come from my own records.</p>
      </div>
    </section>
  )
}
