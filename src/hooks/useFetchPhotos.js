import { useState, useEffect } from 'react'


function useFetchPhotos() {
  const [photos, setPhotos]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    let cancelled = false

    async function fetchPhotos() {
      setLoading(true)
      setError(null)

      try {
        const res = await fetch('https://picsum.photos/v2/list?limit=30')

        // Non-2xx responses don't throw automatically — we throw manually
        if (!res.ok) {
          throw new Error(`API responded with ${res.status} ${res.statusText}`)
        }

        const data = await res.json()

        if (!cancelled) {
          setPhotos(data)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Failed to load photos. Please try again.')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchPhotos()

    // Cleanup: prevent state updates after unmount
    return () => { cancelled = true }
  }, [])

  return { photos, loading, error }
}

export default useFetchPhotos
