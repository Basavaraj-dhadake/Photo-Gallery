import React from 'react'


function ErrorMessage({ message }) {
  return (
    <div className="flex flex-col items-center justify-center py-32 gap-5">
      {/* Icon circle */}
      <div className="w-16 h-16 rounded-full border border-rose/30 flex items-center justify-center">
        <svg
          className="w-7 h-7 text-rose"
          fill="none" viewBox="0 0 24 24"
          strokeWidth={1.5} stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round"
            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
          />
        </svg>
      </div>

      <div className="text-center">
        <p
          className="text-deep text-xl font-light italic mb-2"
          style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '22px' }}
        >
          Something went wrong
        </p>
        <p className="text-muted text-sm max-w-xs leading-relaxed"
           style={{ fontFamily: "'DM Sans', sans-serif" }}>
          {message}
        </p>
      </div>

      <button
        onClick={() => window.location.reload()}
        className="mt-2 px-8 py-3 border border-gold/30 text-deep text-xs tracking-widest uppercase
                   hover:bg-deep hover:text-cream transition-all duration-300"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        Try Again
      </button>
    </div>
  )
}

export default ErrorMessage
