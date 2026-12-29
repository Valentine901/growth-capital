import React, { useState } from 'react'
import { ExternalLink, ImageOff, Trash2, Loader2 } from 'lucide-react'

const GiftCard = ({ gift, handleDeleteGiftcard }) => {
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  const handleDelete = async () => {
    if (!window.confirm('Delete this gift card? This cannot be undone.')) return
    setDeleting(true)
    setError('')
    try {
      await handleDeleteGiftcard(gift.id)
    } catch (err) {
      const detail = err.response?.data?.detail
      setError(typeof detail === 'string' ? detail : 'Could not delete gift card.')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <article className="w-full rounded-2xl border border-zinc-800 bg-zinc-950 p-4 transition-colors hover:border-amber-400/40">
      {gift?.image ? (
        <a
          href={gift.image}
          target="_blank"
          rel="noreferrer"
          aria-label="View full gift card image"
          className="group relative block h-44 overflow-hidden rounded-xl border border-zinc-800 bg-black"
        >
          <img src={gift.image} alt="Gift card" loading="lazy" className="h-full w-full object-contain" />
          <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-md border border-amber-400/30 bg-black/80 px-2 py-1 text-xs text-amber-400 opacity-80 group-hover:opacity-100">
            <ExternalLink size={12} /> View full
          </span>
        </a>
      ) : (
        <div className="flex h-44 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-800 text-sm text-zinc-500">
          <ImageOff size={24} />
          No image
        </div>
      )}

      <div className="mt-4 flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-2">
        <div className="min-w-0 flex-1">
          <span className="block text-xs uppercase tracking-wider text-zinc-500">Code</span>
          <span className="block break-all select-all font-mono text-sm font-semibold text-amber-400">
            {gift?.code || 'Not provided'}
          </span>
        </div>
        <button
          type="button"
          onClick={handleDelete}
          disabled={deleting}
          aria-label="Delete gift card"
          className="shrink-0 rounded-lg p-2 text-zinc-500 hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50 cursor-pointer"
        >
          {deleting ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
        </button>
      </div>

      {error && <p role="alert" className="mt-2 text-xs text-red-400">{error}</p>}
    </article>
  )
}

export default GiftCard