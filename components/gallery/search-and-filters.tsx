"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Filter, X, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect } from "react"
import { SearchBar } from "./search-bar"

interface SearchAndFiltersProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  filters: {
    category: string
    size: string
    minLikes: number
  }
  onFiltersChange: (filters: any) => void
}

export function SearchAndFilters({ searchQuery, onSearchChange, filters, onFiltersChange }: SearchAndFiltersProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const categories = ["nature", "portrait", "travel"]
  const sizes = ["portrait", "landscape", "square"]

  const hasActiveFilters = filters.category !== "" || filters.size !== "" || filters.minLikes > 0

  const handleResetFilters = () => {
    onFiltersChange({
      category: "",
      size: "",
      minLikes: 0,
    })
  }

  if (!mounted) return null

  return (
    <div className="mb-8 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1 min-w-0">
          <SearchBar value={searchQuery} onChange={onSearchChange} onSearch={onSearchChange} />
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="gap-2 bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 dark:from-purple-950 dark:to-pink-950 dark:hover:from-purple-900 dark:hover:to-pink-900 border-purple-200 dark:border-purple-800 text-foreground font-medium transition-all duration-300 hover:scale-105 w-full sm:w-auto"
              >
                <Filter className="h-4 w-4 flex-shrink-0" />
                <span>Filters</span>
                {hasActiveFilters && (
                  <span className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-orange-400 to-red-500 text-xs text-white font-bold animate-pulse">
                    {(filters.category ? 1 : 0) + (filters.size ? 1 : 0) + (filters.minLikes > 0 ? 1 : 0)}
                  </span>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-56 bg-gradient-to-b from-white to-blue-50 dark:from-slate-900 dark:to-blue-950 animate-in fade-in slide-in-from-top-2 duration-300"
            >
              <DropdownMenuLabel className="text-purple-600 dark:text-purple-400 font-bold">Category</DropdownMenuLabel>
              {categories.map((cat) => (
                <DropdownMenuItem
                  key={cat}
                  onClick={() =>
                    onFiltersChange({
                      ...filters,
                      category: filters.category === cat ? "" : cat,
                    })
                  }
                  className="cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors duration-200"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`h-4 w-4 rounded border-2 transition-all duration-300 ${
                        filters.category === cat
                          ? "bg-gradient-to-r from-blue-500 to-cyan-500 border-blue-600 scale-110"
                          : "border-blue-300 dark:border-blue-700"
                      }`}
                    />
                    <span className="capitalize">{cat}</span>
                  </div>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuLabel className="text-purple-600 dark:text-purple-400 font-bold">Size</DropdownMenuLabel>
              {sizes.map((s) => (
                <DropdownMenuItem
                  key={s}
                  onClick={() =>
                    onFiltersChange({
                      ...filters,
                      size: filters.size === s ? "" : s,
                    })
                  }
                  className="cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors duration-200"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`h-4 w-4 rounded border-2 transition-all duration-300 ${
                        filters.size === s
                          ? "bg-gradient-to-r from-blue-500 to-cyan-500 border-blue-600 scale-110"
                          : "border-blue-300 dark:border-blue-700"
                      }`}
                    />
                    <span className="capitalize">{s}</span>
                  </div>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuLabel className="text-purple-600 dark:text-purple-400 font-bold">
                Minimum Likes
              </DropdownMenuLabel>
              {[0, 100, 300, 500].map((likes) => (
                <DropdownMenuItem
                  key={likes}
                  onClick={() =>
                    onFiltersChange({
                      ...filters,
                      minLikes: filters.minLikes === likes ? 0 : likes,
                    })
                  }
                  className="cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors duration-200"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`h-4 w-4 rounded border-2 transition-all duration-300 ${
                        filters.minLikes === likes
                          ? "bg-gradient-to-r from-blue-500 to-cyan-500 border-blue-600 scale-110"
                          : "border-blue-300 dark:border-blue-700"
                      }`}
                    />
                    <span>{likes === 0 ? "Any" : `${likes}+`}</span>
                  </div>
                </DropdownMenuItem>
              ))}
              {hasActiveFilters && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleResetFilters}
                    className="cursor-pointer text-red-500 hover:bg-red-50 dark:hover:bg-red-950 transition-colors duration-200"
                  >
                    <X className="mr-2 h-4 w-4" />
                    Reset Filters
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full hover:bg-blue-200 dark:hover:bg-blue-800 transition-all duration-300 hover:scale-110 border border-blue-200 dark:border-blue-800"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-yellow-400" />
            ) : (
              <Moon className="h-4 w-4 text-blue-600" />
            )}
            <span className="sr-only">Toggle theme</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
