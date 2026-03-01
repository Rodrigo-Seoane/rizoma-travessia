export default function Loading() {
  return (
    <div className="max-w-wide mx-auto px-6 py-section">
      <div className="animate-pulse space-y-4">
        <div className="h-10 bg-muted rounded-lg w-2/3" />
        <div className="h-4 bg-muted rounded w-full" />
        <div className="h-4 bg-muted rounded w-5/6" />
      </div>
    </div>
  )
}
