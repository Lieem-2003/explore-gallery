"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Share2, Eye, Trash2, Edit2 } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { toast } from "sonner"

interface PhotoCardProps {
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
  }
  onDelete?: (id: string) => void
  onEdit?: (photo: any) => void
  onViewDetails?: (photo: any) => void
}

export function PhotoCard({ photo, onDelete, onEdit, onViewDetails }: PhotoCardProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(photo.likes)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikeCount((prev) => (isLiked ? prev - 1 : prev + 1))
  }

  const handleDelete = () => {
    if (onDelete) {
      onDelete(photo.id)
      toast.success("Photo deleted successfully")
    }
    setShowDeleteDialog(false)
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

  return (
    <>
      <Card className="group overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="relative aspect-square overflow-hidden bg-muted min-h-[250px]">
          <img
            src={photo.imageUrl || "/placeholder.svg"}
            alt={photo.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          {/* Hover overlay with smooth animation */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 transition-all duration-300 group-hover:opacity-100">
            <div className="flex flex-wrap gap-2 justify-center">
              <Button
                size="sm"
                variant="secondary"
                onClick={handleLike}
                className="gap-1 transition-all duration-300 hover:scale-110"
              >
                <Heart className={`h-4 w-4 ${isLiked ? "fill-current text-red-500" : ""}`} />
                {likeCount}
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={handleShare}
                className="gap-1 transition-all duration-300 hover:scale-110"
              >
                <Share2 className="h-4 w-4" />
                Share
              </Button>
            </div>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => onViewDetails?.(photo)}
              className="gap-1 transition-all duration-300 hover:scale-110 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white"
            >
              <Eye className="h-4 w-4" />
              View Details
            </Button>
            {onEdit && (
              <Button
                size="sm"
                variant="secondary"
                onClick={() => onEdit(photo)}
                className="gap-1 transition-all duration-300 hover:scale-110"
              >
                <Edit2 className="h-4 w-4" />
                Edit
              </Button>
            )}
            {onDelete && (
              <Button
                size="sm"
                variant="destructive"
                onClick={() => setShowDeleteDialog(true)}
                className="gap-1 transition-all duration-300 hover:scale-110"
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </Button>
            )}
          </div>
        </div>

        {/* Photo info */}
        <div className="space-y-2 p-3 transition-all duration-300">
          <h3 className="line-clamp-1 font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
            {photo.title}
          </h3>
          <p className="line-clamp-2 text-xs text-muted-foreground">{photo.description}</p>
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-medium text-muted-foreground">by {photo.author}</span>
            <span className="inline-block rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 px-2 py-1 text-xs font-medium text-blue-600 dark:text-blue-400 transition-all duration-300 group-hover:from-blue-500/40 group-hover:to-cyan-500/40">
              {photo.category}
            </span>
          </div>
          <div className="flex flex-wrap gap-1 pt-1">
            {photo.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-xs text-muted-foreground hover:text-foreground cursor-pointer transition-colors duration-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </Card>

      {/* Delete confirmation dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent className="animate-in fade-in zoom-in-95 duration-300">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Photo</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{photo.title}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex gap-2">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
