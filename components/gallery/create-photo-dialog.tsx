"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, Eye, Upload, X } from "lucide-react"
import { toast } from "sonner"

interface CreatePhotoDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onPhotoCreated: () => void
}

export function CreatePhotoDialog({ open, onOpenChange, onPhotoCreated }: CreatePhotoDialogProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [previewUrl, setPreviewUrl] = useState("")
  const [uploadMethod, setUploadMethod] = useState<"url" | "file">("url")
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    imageUrl: "",
    category: "nature",
    size: "landscape",
    author: "",
    tags: "",
  })

  const handleImageUrlChange = (url: string) => {
    setFormData({ ...formData, imageUrl: url })
    if (url) {
      setPreviewUrl(url)
    }
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file")
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size must be less than 5MB")
      return
    }

    const reader = new FileReader()
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string
      setFormData({ ...formData, imageUrl: dataUrl })
      setPreviewUrl(dataUrl)
      toast.success("Image uploaded successfully!")
    }
    reader.onerror = () => {
      toast.error("Failed to read file")
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.title || !formData.imageUrl || !formData.author) {
      toast.error("Please fill in all required fields")
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch("/api/photos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          tags: formData.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
        }),
      })

      if (!response.ok) throw new Error("Failed to create photo")

      toast.success("Photo created successfully!")
      setFormData({
        title: "",
        description: "",
        imageUrl: "",
        category: "nature",
        size: "landscape",
        author: "",
        tags: "",
      })
      setPreviewUrl("")
      setUploadMethod("url")
      onOpenChange(false)
      onPhotoCreated()
    } catch (error) {
      toast.error("Failed to create photo")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-gradient-to-b from-white to-blue-50 dark:from-slate-900 dark:to-blue-950">
        <DialogHeader>
          <DialogTitle className="text-2xl bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
            Create New Photo
          </DialogTitle>
          <DialogDescription>Add a new photo to the gallery</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Image Preview */}
          {previewUrl && (
            <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-gradient-to-br from-blue-200 to-cyan-200 dark:from-blue-900 dark:to-cyan-900 shadow-lg">
              <img src={previewUrl || "/placeholder.svg"} alt="Preview" className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => {
                  setPreviewUrl("")
                  setFormData({ ...formData, imageUrl: "" })
                  if (fileInputRef.current) fileInputRef.current.value = ""
                }}
                className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          <div className="flex gap-2 border-b border-blue-200 dark:border-blue-800">
            <button
              type="button"
              onClick={() => setUploadMethod("url")}
              className={`px-4 py-2 font-semibold transition-all ${
                uploadMethod === "url"
                  ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              From URL
            </button>
            <button
              type="button"
              onClick={() => setUploadMethod("file")}
              className={`px-4 py-2 font-semibold transition-all ${
                uploadMethod === "file"
                  ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Upload File
            </button>
          </div>

          {/* URL Input */}
          {uploadMethod === "url" && (
            <div className="space-y-2">
              <Label htmlFor="imageUrl">
                Image URL <span className="text-destructive">*</span>
              </Label>
              <div className="flex gap-2">
                <Input
                  id="imageUrl"
                  placeholder="https://example.com/photo.jpg"
                  value={formData.imageUrl}
                  onChange={(e) => handleImageUrlChange(e.target.value)}
                  required={uploadMethod === "url"}
                  className="border-blue-200 dark:border-blue-800 focus:border-blue-500"
                />
                {formData.imageUrl && (
                  <Button type="button" variant="outline" size="icon" onClick={() => setPreviewUrl(formData.imageUrl)}>
                    <Eye className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          )}

          {/* File Upload */}
          {uploadMethod === "file" && (
            <div className="space-y-2">
              <Label htmlFor="fileUpload">
                Upload Image <span className="text-destructive">*</span>
              </Label>
              <div className="relative">
                <input
                  ref={fileInputRef}
                  id="fileUpload"
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  required={uploadMethod === "file"}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full flex items-center justify-center gap-2 px-4 py-8 border-2 border-dashed border-blue-300 dark:border-blue-700 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors cursor-pointer"
                >
                  <Upload className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <div className="text-center">
                    <p className="font-semibold text-foreground">Click to upload or drag and drop</p>
                    <p className="text-sm text-muted-foreground">PNG, JPG, GIF up to 5MB</p>
                  </div>
                </button>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="title">
              Title <span className="text-destructive">*</span>
            </Label>
            <Input
              id="title"
              placeholder="Photo title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              className="border-blue-200 dark:border-blue-800 focus:border-blue-500"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="author">
              Author <span className="text-destructive">*</span>
            </Label>
            <Input
              id="author"
              placeholder="Your name"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              required
              className="border-blue-200 dark:border-blue-800 focus:border-blue-500"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Photo description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="border-blue-200 dark:border-blue-800 focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select
                value={formData.category}
                onValueChange={(value: string) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger id="category" className="border-blue-200 dark:border-blue-800">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="nature">Nature</SelectItem>
                  <SelectItem value="portrait">Portrait</SelectItem>
                  <SelectItem value="travel">Travel</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="size">Size</Label>
              <Select value={formData.size} onValueChange={(value: string) => setFormData({ ...formData, size: value })}>
                <SelectTrigger id="size" className="border-blue-200 dark:border-blue-800">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="portrait">Portrait</SelectItem>
                  <SelectItem value="landscape">Landscape</SelectItem>
                  <SelectItem value="square">Square</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tags">Tags (comma-separated)</Label>
            <Input
              id="tags"
              placeholder="nature, sunset, landscape"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              className="border-blue-200 dark:border-blue-800 focus:border-blue-500"
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isLoading}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold"
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Photo
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
