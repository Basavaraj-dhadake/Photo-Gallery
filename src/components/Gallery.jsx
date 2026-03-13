import React, {
  useState,
  useReducer,
  useCallback,
  useMemo,
  useEffect,
} from 'react'

import useFetchPhotos from '../hooks/useFetchPhotos'
import { favouritesReducer, initialFavourites } from '../context/favouritesReducer'
import SearchBar     from './SearchBar'
import PhotoCard     from './PhotoCard'
import LoadingSpinner from './LoadingSpinner'
import ErrorMessage  from './ErrorMessage'

const STORAGE_KEY = 'brd_gallery_favourites'

/**
 * Gallery
 * ─────────────────────────────────────────────────────────
 * Root UI component. Wires together all 7 assignment requirements:
 *
 *  1. Project setup  → React + Vite + Tailwind (done at project level)
 *  2. Fetch photos   → via useFetchPhotos hook
 *  3. Responsive grid → Tailwind: grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
 *  4. Search filter  → real-time, no API call
 *  5. Favourites     → useReducer + localStorage persistence
 *  6. Custom hook    → useFetchPhotos
 *  7. useCallback + useMemo → handleSearchChange + filteredPhotos
 */
function Gallery() {

  // ── Requirement 6 & 2: fetch via custom hook ──────────────────────────────
  const { photos, loading, error } = useFetchPhotos()

  // ── Requirement 5: favourites with useReducer ─────────────────────────────
  const [favourites, dispatch] = useReducer(favouritesReducer, initialFavourites)

  // Hydrate from localStorage on first mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const ids = JSON.parse(raw)        // stored as a plain array
        dispatch({ type: 'INIT', payload: ids })
      }
    } catch {
      // Corrupt localStorage — start fresh
    }
  }, [])

  // Persist to localStorage whenever favourites changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...favourites]))
    } catch {
      // Private-browsing quota exceeded — ignore silently
    }
  }, [favourites])

  // ── Requirement 4: search state ───────────────────────────────────────────
  const [searchQuery, setSearchQuery] = useState('')

  // ── Requirement 7a: useCallback on the search handler ────────────────────
  /**
   * useCallback ensures handleSearchChange has a stable reference across
   * renders. Without it, a new function object is created every render,
   * which forces SearchBar to re-render unnecessarily because its onChange
   * prop appears to have "changed" (different reference, same behaviour).
   * The empty dependency array [] is correct here — setSearchQuery from
   * useState is guaranteed stable by React.
   */
  const handleSearchChange = useCallback((e) => {
    setSearchQuery(e.target.value)
  }, [])

  // ── Requirement 7b: useMemo for filtered list ─────────────────────────────
  /**
   * useMemo caches the filtered array so we only recompute it when `photos`
   * or `searchQuery` actually change. Without it, the .filter() runs on
   * every render — including renders caused by toggling a favourite — even
   * though neither the photos nor the search query changed.
   */
  const filteredPhotos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return photos
    return photos.filter(p => p.author.toLowerCase().includes(q))
  }, [photos, searchQuery])

  // ── Toggle favourite handler (stable ref via useCallback) ─────────────────
  const handleToggleFavourite = useCallback((photoId) => {
    dispatch({ type: 'TOGGLE_FAVOURITE', payload: photoId })
  }, [])

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAF7F2' }}>

      {/* ── NAVBAR ── */}
      <header
        className="sticky top-0 z-50 border-b"
        style={{
          backgroundColor: 'rgba(250,247,242,0.92)',
          borderColor: 'rgba(201,151,58,0.18)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-4 flex items-center justify-between gap-4">

          {/* Logo */}
          <a
            href="/"
            className="flex-shrink-0"
            style={{ fontFamily: "'Cormorant Garamond', serif", textDecoration: 'none' }}
          >
            <span className="text-2xl font-semibold tracking-wide" style={{ color: '#1A1410' }}>
              BRD<span style={{ color: '#C9973A' }}>.</span>Gallery
            </span>
          </a>

          {/* Favourites counter */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24" strokeWidth={1.8} stroke="#C9973A" fill="#C9973A"
            >
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
            <span
              className="text-xs tracking-widest uppercase"
              style={{ color: '#8A7A72', fontFamily: "'DM Sans', sans-serif" }}
            >
              {favourites.size} saved
            </span>
          </div>
        </div>

        {/* Search bar row */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 pb-4">
          <SearchBar value={searchQuery} onChange={handleSearchChange} />
        </div>
      </header>

      {/* ── HERO STRIP ── */}
      <div
        className="border-b overflow-hidden"
        style={{ borderColor: 'rgba(201,151,58,0.15)', backgroundColor: '#1A1410' }}
      >
        <div className="flex gap-14 w-max animate-marquee py-3 px-8">
          {[
            'Wedding Photography', 'Portrait Sessions', 'Landscape Gallery',
            'Travel Diaries', 'Editorial Shoots', 'Fine Art Prints',
            'Wedding Photography', 'Portrait Sessions', 'Landscape Gallery',
            'Travel Diaries', 'Editorial Shoots', 'Fine Art Prints',
          ].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-3 whitespace-nowrap text-[11px] tracking-widest uppercase"
              style={{ color: 'rgba(250,247,242,0.35)', fontFamily: "'DM Sans', sans-serif" }}
            >
              <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: '#C9973A' }} />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── MAIN ── */}
      <main className="max-w-7xl mx-auto px-6 sm:px-10 py-12">

        {/* Page heading */}
        {!loading && !error && (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span
                className="block text-[11px] tracking-widest uppercase mb-2"
                style={{ color: '#C9973A', fontFamily: "'DM Sans', sans-serif" }}
              >
                Curated Collection
              </span>
              <h1
                className="text-4xl sm:text-5xl font-light leading-tight"
                style={{ fontFamily: "'Cormorant Garamond', serif", color: '#1A1410' }}
              >
                Photo <em className="italic" style={{ color: '#C9973A' }}>Gallery</em>
              </h1>
            </div>

            {/* Result count */}
            <p
              className="text-sm pb-1"
              style={{ color: '#8A7A72', fontFamily: "'DM Sans', sans-serif" }}
            >
              Showing{' '}
              <span style={{ color: '#1A1410', fontWeight: 500 }}>{filteredPhotos.length}</span>
              {' '}of {photos.length} photos
              {searchQuery && (
                <> for <span style={{ color: '#C9973A' }}>"{searchQuery}"</span></>
              )}
            </p>
          </div>
        )}

        {/* States */}
        {loading && <LoadingSpinner />}
        {error   && <ErrorMessage message={error} />}

        {/* ── Requirement 3: Responsive Grid ── */}
        {!loading && !error && (
          <>
            {filteredPhotos.length === 0 ? (
              /* Empty state */
              <div className="flex flex-col items-center py-28 gap-4">
                <div
                  className="w-14 h-14 rounded-full border flex items-center justify-center"
                  style={{ borderColor: 'rgba(201,151,58,0.3)' }}
                >
                  <svg className="w-6 h-6" style={{ color: '#8A7A72' }}
                    fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round"
                      d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                  </svg>
                </div>
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '22px',
                  color: '#1A1410',
                  fontStyle: 'italic',
                }}>
                  No photographers found
                </p>
                <p style={{ color: '#8A7A72', fontSize: '14px', fontFamily: "'DM Sans', sans-serif" }}>
                  Try a different name
                </p>
              </div>
            ) : (
              /*
               * RESPONSIVE GRID — Requirement 3
               * mobile  (default) : 1 column
               * tablet  (sm)      : 2 columns
               * desktop (lg)      : 4 columns
               */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {filteredPhotos.map((photo) => (
                  <PhotoCard
                    key={photo.id}
                    photo={photo}
                    isFavourite={favourites.has(photo.id)}
                    onToggle={() => handleToggleFavourite(photo.id)}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      {/* ── FOOTER ── */}
      <footer
        className="mt-20 border-t py-10 px-6 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-4"
        style={{ borderColor: 'rgba(201,151,58,0.12)', backgroundColor: '#1A1410' }}
      >
        <span
          className="text-xl font-semibold tracking-wide"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: '#FAF7F2' }}
        >
          BRD<span style={{ color: '#C9973A' }}>.</span>Gallery
        </span>
        <p
          className="text-xs tracking-widest uppercase"
          style={{ color: 'rgba(250,247,242,0.3)', fontFamily: "'DM Sans', sans-serif" }}
        >
          © 2026 BRD.Gallery — All rights reserved
        </p>
      </footer>
    </div>
  )
}

export default Gallery
