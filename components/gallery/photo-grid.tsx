"use client"

import { useEffect, useRef, useState } from "react"
import useSWR from "swr"
import { motion, AnimatePresence } from "framer-motion"
import { PhotoCard } from "./photo-card"
import { PhotoDetailModal } from "./photo-detail-modal"
import { Skeleton } from "@/components/ui/skeleton"
import { Loader2 } from "lucide-react"

interface PhotoGridProps {
  searchQuery: string
  filters: {
    category: string
    size: string
    minLikes: number
  }
  refreshTrigger: number
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function PhotoGrid({ searchQuery, filters, refreshTrigger }: PhotoGridProps) {
  const [page, setPage] = useState(1)
  const [allPhotos, setAllPhotos] = useState<any[]>([])
  const [selectedPhoto, setSelectedPhoto] = useState<any>(null)
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(-1)
  const observerTarget = useRef<HTMLDivElement>(null)
  const [isAutoLoading, setIsAutoLoading] = useState(false)

  const queryParams = new URLSearchParams({
    page: page.toString(),
    limit: "12",
    search: searchQuery,
    category: filters.category,
    size: filters.size,
    minLikes: filters.minLikes.toString(),
  })

  const { data, isLoading, error } = useSWR(
    [`/api/photos?${queryParams.toString()}`, refreshTrigger],
    ([url]) => fetcher(url),
    {
      revalidateOnFocus: false,
      dedupingInterval: 0,
    }
  )

  // Reset khi filter/search thay đổi
  useEffect(() => {
    setPage(1)
    setAllPhotos([])
    setIsAutoLoading(false)
  }, [searchQuery, filters, refreshTrigger])

  // Khi data mới về
  useEffect(() => {
    if (data?.photos) {
      if (page === 1) {
        setAllPhotos(data.photos)
      } else {
        setAllPhotos((prev) => [...prev, ...data.photos])
      }
      setIsAutoLoading(false)
    }
  }, [data, page])

  // Infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          data?.hasMore &&
          !isLoading &&
          !error &&
          !isAutoLoading
        ) {
          setIsAutoLoading(true)
          setPage((prev) => prev + 1)
        }
      },
      { threshold: 0.1, rootMargin: "150px" }
    )

    if (observerTarget.current) observer.observe(observerTarget.current)
    return () => observer.disconnect()
  }, [data?.hasMore, isLoading, error, isAutoLoading])

  const isInitialLoading = isLoading && page === 1
  const hasMore = data?.hasMore ?? false

  const handleViewDetails = (photo: any) => {
    setSelectedPhoto(photo)
    setSelectedPhotoIndex(allPhotos.findIndex((p) => p.id === photo.id))
  }

  const handleNextPhoto = () => {
    if (selectedPhotoIndex < allPhotos.length - 1) {
      const nextPhoto = allPhotos[selectedPhotoIndex + 1]
      setSelectedPhoto(nextPhoto)
      setSelectedPhotoIndex(selectedPhotoIndex + 1)
    }
  }

  const handlePrevPhoto = () => {
    if (selectedPhotoIndex > 0) {
      const prevPhoto = allPhotos[selectedPhotoIndex - 1]
      setSelectedPhoto(prevPhoto)
      setSelectedPhotoIndex(selectedPhotoIndex - 1)
    }
  }

  // Hiệu ứng fade-up
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <div className="space-y-10">
      {/* Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {isInitialLoading ? (
          Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="mb-4 break-inside-avoid animate-in fade-in duration-500"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <Skeleton className="aspect-square w-full rounded-lg bg-gradient-to-br from-blue-200 to-cyan-200 dark:from-blue-900 dark:to-cyan-900" />
              <Skeleton className="mt-2 h-4 w-3/4 bg-blue-100 dark:bg-blue-900" />
              <Skeleton className="mt-1 h-3 w-1/2 bg-blue-100 dark:bg-blue-900" />
            </div>
          ))
        ) : allPhotos.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center py-12 text-center animate-in fade-in zoom-in-50 duration-500">
            <div className="mb-4 text-5xl animate-bounce">🔍</div>
            <p className="text-lg font-bold bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
              No photos found
            </p>
            <p className="text-sm text-muted-foreground">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <AnimatePresence>
            {allPhotos.map((photo, index) => (
              <motion.div
                key={photo.id}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                  ease: "easeOut",
                }}
                className="mb-4 break-inside-avoid"
                style={{ minHeight: 300 }}
              >
                <PhotoCard photo={photo} onViewDetails={handleViewDetails} />
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>

      {/* Infinite scroll trigger */}
      {hasMore && (
        <div ref={observerTarget} className="flex justify-center py-10">
          {(isLoading || isAutoLoading) && (
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold animate-in fade-in duration-300">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Loading more photos...</span>
            </div>
          )}
        </div>
      )}

      <PhotoDetailModal
        photo={selectedPhoto}
        isOpen={!!selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
        onNext={handleNextPhoto}
        onPrev={handlePrevPhoto}
        hasNext={selectedPhotoIndex < allPhotos.length - 1}
        hasPrev={selectedPhotoIndex > 0}
      />
    </div>
  )
}
