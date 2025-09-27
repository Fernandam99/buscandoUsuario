import { useEffect, useState } from 'react'

export default function SearchInput({ onSearch }) {
  const [query, setQuery] = useState('')

  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearch(query)
    }, 500)

    return () => clearTimeout(timeout)
  }, [query, onSearch])

  return (
    <input
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      className="w-full p-2 border border-blue-200 rounded shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-300 bg-blue-50 placeholder-blue-400 text-blue-900"
      type="text"
      placeholder="Buscar..."
    />
  )
}
