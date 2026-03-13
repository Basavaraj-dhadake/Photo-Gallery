import React, { useState } from 'react'


function PhotoCard({ photo, isFavourite, onToggle }) {
  const [loaded, setLoaded]   = useState(false)
  const [popping, setPopping] = useState(false)

  // Picsum provides fixed-size URLs: /id/{id}/{width}/{height}
  const src = `https://picsum.photos/id/${photo.id}/600/450`

  const handleHeart = () => {
    setPopping(true)
    setTimeout(() => setPopping(false), 260)
    onToggle()
  }

  return (
    <article className="group bg-warm border border-gold/10 overflow-hidden flex flex-col
                        hover:shadow-[0_20px_60px_rgba(26,20,16,0.10)] transition-shadow duration-500">

      {/* ── Image area ── */}
      <div className="relative w-full h-52 overflow-hidden bg-blush flex-shrink-0">

        {/* Shimmer skeleton while image loads */}
        {!loaded && (
          <div className="absolute inset-0 shimmer-bg" />
        )}

        <img
          src={src}
          alt={`Photo by ${photo.author}`}
          className={`
            w-full h-full object-cover
            transition-all duration-700
            group-hover:scale-105
            ${loaded ? 'opacity-100' : 'opacity-0'}
          `}
          style={{ filter: 'saturate(0.88)' }}
          onLoad={() => setLoaded(true)}
        />

        {/* Dark overlay on hover */}
        <div className="absolute inset-0 bg-deep/0 group-hover:bg-deep/20 transition-all duration-500" />

        {/* Favourite badge — top-right corner when active */}
        {isFavourite && (
          <div className="absolute top-3 left-3 bg-gold/90 backdrop-blur-sm px-2 py-1">
            <span className="text-deep text-[10px] tracking-widest uppercase"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Saved
            </span>
          </div>
        )}
      </div>

      {/* ── Footer ── */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-gold/10">
        <div className="min-w-0 flex-1 pr-3">
          <p
            className="text-sm font-medium text-deep truncate"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            {photo.author}
          </p>
          <p
            className="text-[11px] tracking-wider uppercase text-muted mt-0.5"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Photographer
          </p>
        </div>

        {/* Heart button */}
        <button
          onClick={handleHeart}
          aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
          className="flex-shrink-0 w-9 h-9 flex items-center justify-center
                     border border-gold/20 hover:border-gold/60
                     transition-all duration-200 hover:bg-gold-pale/40"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            className={`
              w-5 h-5 transition-all duration-200
              ${popping ? 'animate-heart-pop' : ''}
              ${isFavourite
                ? 'fill-gold stroke-gold'
                : 'fill-none stroke-muted hover:stroke-gold'
              }
            `}
          >
            <path
              strokeLinecap="round" strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
        </button>
      </div>
    </article>
  )
}

export default PhotoCard
