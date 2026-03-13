import React from 'react'

function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-32 gap-6">
      {/* Outer decorative ring */}
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border border-gold-pale" />
        <div
          className="absolute inset-0 rounded-full border-t border-gold animate-spin-slow"
          style={{ animationDuration: '0.9s' }}
        />
        {/* Centre dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-gold opacity-80" />
        </div>
      </div>

      <div className="text-center">
        <p
          className="font-cormorant text-deep text-2xl font-light italic"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Curating your gallery…
        </p>
        <p className="text-muted text-xs tracking-widest uppercase mt-2 font-dm"
           style={{ fontFamily: "'DM Sans', sans-serif" }}>
          Please wait
        </p>
      </div>
    </div>
  )
}

export default LoadingSpinner
