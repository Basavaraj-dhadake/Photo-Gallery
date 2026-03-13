import React from 'react'


function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full max-w-lg mx-auto">
      {/* Search icon */}
      <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
        <svg
          className="w-4 h-4 text-muted"
          fill="none" viewBox="0 0 24 24"
          strokeWidth={2} stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round"
            d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
        </svg>
      </span>

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Search by photographer name…"
        className="
          w-full pl-11 pr-10 py-3
          bg-warm border border-gold/20
          text-sm text-deep placeholder-muted
          focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30
          transition-all duration-200
        "
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      />

      {/* Clear button — only visible when there's text */}
      {value && (
        <button
          onClick={() => onChange({ target: { value: '' } })}
          className="absolute inset-y-0 right-4 flex items-center text-muted hover:text-gold transition-colors duration-200"
          aria-label="Clear search"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  )
}

export default SearchBar
