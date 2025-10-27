"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Heart, Share2, Download, X, ChevronLeft, ChevronRight } from "lucide-react"
import { toast } from "sonner"

interface PhotoDetailModalProps {
  photo: {
    id: string
    title: string
    description: string
    imageUrl: string
    category: string
    size: string
    likes: number
    author: string
    tags: string[]
  } | null
  isOpen: boolean
  onClose: () => void
  onNext?: () => void
  onPrev?: () => void
  hasNext?: boolean
  hasPrev?: boolean
}

export function PhotoDetailModal({ photo, isOpen, onClose, onNext, onPrev, hasNext, hasPrev }: PhotoDetailModalProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(photo?.likes || 0)

  if (!photo) return null

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikeCount((prev) => (isLiked ? prev - 1 : prev + 1))
    toast.success(isLiked ? "Removed from favorites" : "Added to favorites")
  }

  const handleShare = () => {
    const shareText = `Check out this photo: ${photo.title} by ${photo.author}`
    if (navigator.share) {
      navigator.share({
        title: photo.title,
        text: shareText,
      })
    } else {
      navigator.clipboard.writeText(shareText)
      toast.success("Copied to clipboard!")
    }
  }

  const handleDownload = () => {
    const link = document.createElement("a")
    link.href = photo.imageUrl
    link.download = `${photo.title}.jpg`
    link.click()
    toast.success("Download started")
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-full max-h-[90vh] overflow-y-auto p-0 border-0 bg-background/95 backdrop-blur-sm animate-in fade-in zoom-in-95 duration-300">
        <div className="sticky top-0 z-50 flex items-center justify-between bg-gradient-to-b from-background/95 to-background/50 p-4 backdrop-blur-sm border-b border-border/50">
          <DialogHeader className="flex-1">
            <DialogTitle className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
              {photo.title}
            </DialogTitle>
          </DialogHeader>
          <div className="flex items-center gap-2">
            {hasPrev && (
              <Button variant="ghost" size="icon" onClick={onPrev} className="hover:bg-primary/10 transition-colors">
                <ChevronLeft className="h-5 w-5" />
              </Button>
            )}
            {hasNext && (
              <Button variant="ghost" size="icon" onClick={onNext} className="hover:bg-primary/10 transition-colors">
                <ChevronRight className="h-5 w-5" />
              </Button>
            )}
            <Button variant="ghost" size="icon" onClick={onClose} className="hover:bg-destructive/10 transition-colors">
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="space-y-6 p-6">
          {/* Image */}
          <div className="relative group overflow-hidden rounded-xl bg-muted animate-in fade-in slide-in-from-bottom-4 duration-500">
            <img
              src={photo.imageUrl || "/placeholder.svg"}
              alt={photo.title}
              className="w-full h-auto max-h-[500px] object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
            <Button
              onClick={handleLike}
              className={`gap-2 flex-1 sm:flex-none transition-all duration-300 ${
                isLiked
                  ? "bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white"
                  : "bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white"
              }`}
            >
              <Heart className={`h-5 w-5 ${isLiked ? "fill-current" : ""}`} />
              {likeCount} Likes
            </Button>
            <Button
              onClick={handleShare}
              className="gap-2 flex-1 sm:flex-none bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white transition-all duration-300"
            >
              <Share2 className="h-5 w-5" />
              Share
            </Button>
            <Button
              onClick={handleDownload}
              className="gap-2 flex-1 sm:flex-none bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white transition-all duration-300"
            >
              <Download className="h-5 w-5" />
              Download
            </Button>
          </div>

          {/* Photo Details */}
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2 p-4 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 border border-blue-200 dark:border-blue-800/50 transition-all duration-300 hover:shadow-lg">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Description</p>
                <p className="text-sm text-foreground leading-relaxed">{photo.description}</p>
              </div>

              <div className="space-y-2 p-4 rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border border-purple-200 dark:border-purple-800/50 transition-all duration-300 hover:shadow-lg">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Author</p>
                <p className="text-sm font-medium text-foreground">{photo.author}</p>
              </div>

              <div className="space-y-2 p-4 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border border-green-200 dark:border-green-800/50 transition-all duration-300 hover:shadow-lg">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Category</p>
                <p className="text-sm font-medium text-foreground">{photo.category}</p>
              </div>

              <div className="space-y-2 p-4 rounded-lg bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/30 dark:to-red-950/30 border border-orange-200 dark:border-orange-800/50 transition-all duration-300 hover:shadow-lg">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Size</p>
                <p className="text-sm font-medium text-foreground">{photo.size}</p>
              </div>
            </div>

            {/* Tags */}
            {photo.tags.length > 0 && (
              <div className="space-y-2 p-4 rounded-lg bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-950/30 dark:to-blue-950/30 border border-indigo-200 dark:border-indigo-800/50">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Tags</p>
                <div className="flex flex-wrap gap-2">
                  {photo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 text-white text-xs font-medium hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
