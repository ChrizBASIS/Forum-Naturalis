import { useState, useEffect } from 'react'
import { client } from '../lib/sanity'

export function useSanityData(query, fallback = null) {
  const [data, setData] = useState(fallback)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!import.meta.env.VITE_SANITY_PROJECT_ID) {
      setLoading(false)
      return
    }

    client
      .fetch(query)
      .then((result) => {
        if (result) {
          setData(result)
        }
      })
      .catch((err) => {
        console.warn('Sanity fetch failed, using fallback data:', err.message)
      })
      .finally(() => setLoading(false))
  }, [query])

  return { data, loading }
}
