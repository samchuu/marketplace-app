import { Search } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router"

export default function SearchBar() {
  const [searchTerm, setSearchTerm] = useState("")
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedTerm = searchTerm.trim()

    if (trimmedTerm !== "") {
      navigate(`/search?q=${encodeURIComponent(trimmedTerm)}`)
    }
    setSearchTerm("")
  }

  return (
    <form onSubmit={handleSubmit} className="relative mt-4 md:mt-6">
      <Search className="absolute top-2.5 right-2 lg:top-3 lg:right-4 text-[#979595]" size={16} aria-hidden="true" />
      <label htmlFor="search" className="sr-only">
        Search for items
      </label>
      <input
        type="text"
        id="search"
        name="search"
        placeholder="Search for items"
        onChange={(e) => setSearchTerm(e.target.value)}
        value={searchTerm}
        className="w-full bg-white pl-4 p-1.5 lg:p-2.5 lg:pl-4 py-2 placeholder:text-sm text-sm rounded-full outline-1"
      />
    </form>
  )
}
