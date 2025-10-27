"use client"

import { Button } from "@/components/ui/button"
import { Plus, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

interface GalleryHeaderProps {
  onCreateClick: () => void
}

export function GalleryHeader({ onCreateClick }: GalleryHeaderProps) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <header className="border-b border-blue-200 dark:border-blue-800 bg-gradient-to-r from-blue-50 via-cyan-50 to-teal-50 dark:from-blue-950 dark:via-cyan-950 dark:to-teal-950 sticky top-0 z-40 backdrop-blur-md bg-opacity-95 dark:bg-opacity-95 shadow-lg shadow-blue-200/50 dark:shadow-blue-900/50 animate-in fade-in slide-in-from-top-8 duration-500">
      <div className="container mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 py-4 sm:py-6 gap-4">
        <div className="animate-in fade-in slide-in-from-left-4 duration-500">
          <h1 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 dark:from-blue-400 dark:via-cyan-400 dark:to-teal-400 bg-clip-text text-transparent">
            Explore Gallery
          </h1>
          <p className="text-xs sm:text-sm text-blue-600 dark:text-blue-300 font-medium mt-1">
            Discover and share beautiful photos
          </p>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto animate-in fade-in slide-in-from-right-4 duration-500">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full hover:bg-blue-200 dark:hover:bg-blue-800 transition-all duration-300 hover:scale-110"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5 text-yellow-400" />
            ) : (
              <Moon className="h-5 w-5 text-blue-600" />
            )}
            <span className="sr-only">Toggle theme</span>
          </Button>
          <Button
            onClick={onCreateClick}
            className="gap-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex-1 sm:flex-none"
          >
            <Plus className="h-5 w-5" />
            <span className="hidden sm:inline">Create Photo</span>
            <span className="sm:hidden">Create</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
