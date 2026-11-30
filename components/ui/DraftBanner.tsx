export function DraftBanner({ label = 'Draft, not published' }: { label?: string }) {
  return (
    <div className="draft-banner" role="note" aria-label={label}>
      <span className="draft-banner__badge">{label}</span>
    </div>
  )
}
