"use client"

import { SearchIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  onSearch: (value: string) => void
}

export const SearchBar = ({ value, onChange, onSearch }: SearchBarProps) => {
  const [searchSubmittedOutline, setSearchSubmittedOutline] = useState(false)
  const [searchSubmittedShadow, setSearchSubmittedShadow] = useState(false)

  function handleSearch() {
    setSearchSubmittedOutline(true)
    setSearchSubmittedShadow(true)
    onSearch(value)
  }

  useEffect(() => {
    if (searchSubmittedOutline) {
      setTimeout(() => {
        setSearchSubmittedOutline(false)
      }, 150)
    }
  }, [searchSubmittedOutline])

  useEffect(() => {
    if (searchSubmittedShadow) {
      setTimeout(() => {
        setSearchSubmittedShadow(false)
      }, 1000)
    }
  }, [searchSubmittedShadow])

  return (
    <label
      className={cn(
        "relative inline-flex origin-center rounded-full text-neutral-500 dark:text-neutral-400",
        "group transform-gpu transition-all ease-in-out",
        "before:absolute before:top-0 before:left-0 before:h-full before:w-full before:transform-gpu before:rounded-full before:transition-all before:duration-700 before:ease-in-out before:content-['']",
        searchSubmittedShadow
          ? "before:shadow-[0px_0px_0px_8px_rgba(59,130,246,0.3)] before:blur-2xl"
          : "before:shadow-[0px_0px_1px_0px_#FFFFFF00] before:blur-0",
        searchSubmittedOutline ? "scale-90 duration-75" : "duration-300 hover:scale-105",
      )}
      htmlFor="search"
    >
      <input
        className={cn(
          "peer max-w-10 transform-gpu rounded-full p-3 pl-12 transition-all ease-in-out focus:max-w-96",
          // BACKGROUND - bright gradient
          "bg-gradient-to-r from-blue-50 to-cyan-50 hover:from-blue-100 hover:to-cyan-100",
          "dark:bg-gradient-to-r dark:from-blue-950 dark:to-cyan-950 dark:hover:from-blue-900 dark:hover:to-cyan-900",
          // OUTLINE
          "-outline-offset-1 outline outline-2",
          searchSubmittedOutline
            ? "outline-blue-500 duration-150"
            : "outline-blue-200/50 duration-300 hover:outline-blue-300/100 dark:outline-blue-800/50 dark:hover:outline-blue-700/100",
          // PLACEHOLDER
          "placeholder-blue-400/50 focus:placeholder-blue-500 dark:placeholder-blue-600/50 dark:focus:placeholder-blue-400",
          // TEXT
          "text-foreground font-medium",
        )}
        id="search"
        onBlur={() => {
          setSearchSubmittedOutline(false)
          setSearchSubmittedShadow(false)
        }}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSearch()
          }
        }}
        placeholder="Search photos..."
        type="search"
        value={value}
      />
      <SearchIcon className="-translate-y-1/2 pointer-events-none absolute top-1/2 left-4 h-5 w-5 text-blue-500 transition-colors peer-focus:text-blue-600 dark:text-blue-400 dark:peer-focus:text-blue-300" />
    </label>
  )
}
