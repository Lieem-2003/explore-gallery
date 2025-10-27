"use client"

import { useEffect, useState } from "react"
import CardNav from "./card-nav"

interface CardNavWrapperProps {
  onCreatePhotoClick: () => void
}

export function CardNavWrapper({ onCreatePhotoClick }: CardNavWrapperProps) {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) return null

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
    <CardNav
      logo="/logo.png"
      logoAlt="Photo Gallery"
      items={navItems}
      className="mb-8"
      baseColor="rgba(255, 255, 255, 0.95)"
      menuColor="#667eea"
      buttonBgColor="linear-gradient(135deg, #ff6b6b 0%, #ff8e53 100%)"
      buttonTextColor="#fff"
    />
  )
}
