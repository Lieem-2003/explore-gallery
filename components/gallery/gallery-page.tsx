"use client"

import { useState } from "react"
import CardNav from "./card-nav"
import { SearchAndFilters } from "./search-and-filters"
import { PhotoGrid } from "./photo-grid"
import { CreatePhotoDialog } from "./create-photo-dialog"

export function GalleryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState({
    category: "",
    size: "",
    minLikes: 0,
  })
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handlePhotoCreated = () => {
    setIsCreateDialogOpen(false)
    setRefreshTrigger((prev) => prev + 1)
  }

  const navItems = [
    {
      label: "Browse",
      bgColor: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      textColor: "#fff",
      links: [
        { label: "All Photos", href: "#all", ariaLabel: "View all photos" },
        { label: "Trending", href: "#trending", ariaLabel: "View trending photos" },
      ],
    },
    {
      label: "Categories",
      bgColor: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      textColor: "#fff",
      links: [
        { label: "Nature", href: "#nature", ariaLabel: "View nature photos" },
        { label: "Urban", href: "#urban", ariaLabel: "View urban photos" },
      ],
    },
    {
      label: "Discover",
      bgColor: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      textColor: "#fff",
      links: [
        { label: "Popular", href: "#popular", ariaLabel: "View popular photos" },
        { label: "Recent", href: "#recent", ariaLabel: "View recent photos" },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background pt-24">
      <CardNav
        logo="/logo.png"
        logoAlt="Photo Gallery"
        items={navItems}
        className="mb-8"
        baseColor="rgba(255, 255, 255, 0.95)"
        menuColor="#667eea"
        buttonBgColor="linear-gradient(135deg, #ff6b6b 0%, #ff8e53 100%)"
        buttonTextColor="#fff"
        onCreatePhotoClick={() => setIsCreateDialogOpen(true)}
      />

      <main className="container mx-auto px-4 py-6 sm:py-8 animate-in fade-in duration-500">
        <SearchAndFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filters={filters}
          onFiltersChange={setFilters}
        />
        <PhotoGrid searchQuery={searchQuery} filters={filters} refreshTrigger={refreshTrigger} />
      </main>
      <CreatePhotoDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        onPhotoCreated={handlePhotoCreated}
      />
    </div>
  )
}
