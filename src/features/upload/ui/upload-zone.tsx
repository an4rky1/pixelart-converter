"use client"

import { useState } from "react"
import { Button } from "@/shared/ui/button"

interface UploadZoneProps {
  selectedFile: File | null
  isDragging: boolean
  onFileSelect: (file: File) => void
  onDragOver: (e: React.DragEvent) => void
  onDragLeave: () => void
  onDrop: (e: React.DragEvent) => void
}

export function UploadZone({
  selectedFile,
  isDragging,
  onFileSelect,
  onDragOver,
  onDragLeave,
  onDrop,
}: UploadZoneProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) onFileSelect(file)
  }

  const handleClick = () => {
    document.getElementById("file-upload")?.click()
  }

  return (
    <div className="flex-1 flex flex-col justify-center items-center p-6 w-full">
      <input
        type="file"
        accept="image/png,image/jpeg,image/jpg,image/webp,image/gif,image/*"
        onChange={handleFileChange}
        id="file-upload"
        className="hidden"
      />

      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={handleClick}
        className={`pixel-border-sm p-8 transition-all duration-300 cursor-pointer text-center w-full max-w-md ${
          isDragging
            ? "bg-[rgb(var(--primary))] bg-opacity-20 scale-105"
            : "bg-[rgb(var(--muted))]"
        }`}
      >
        <div className="text-5xl mb-4">📁</div>
        <h3 className="text-lg font-bold mb-2">DROP YOUR IMAGE</h3>
        <p className="text-[rgb(var(--muted-foreground))] text-sm mb-4">
          PNG, JPG, WEBP, GIF
        </p>

        <div className="flex gap-2 justify-center mb-4">
          <span className="pixel-border-sm px-2 py-1 bg-[rgb(var(--primary))] text-[rgb(var(--primary-foreground))] text-[8px] font-bold">
            PNG
          </span>
          <span className="pixel-border-sm px-2 py-1 bg-[rgb(var(--secondary))] text-[rgb(var(--secondary-foreground))] text-[8px] font-bold">
            JPG
          </span>
          <span className="pixel-border-sm px-2 py-1 bg-[rgb(var(--accent))] text-[rgb(var(--accent-foreground))] text-[8px] font-bold">
            WEBP
          </span>
          <span className="pixel-border-sm px-2 py-1 bg-[rgb(var(--muted))] text-[rgb(var(--foreground))] text-[8px] font-bold">
            GIF
          </span>
        </div>

        {selectedFile ? (
          <div className="pixel-border-sm inline-block px-4 py-2 bg-[rgb(var(--card))]">
            <p className="text-[9px] text-[rgb(var(--primary))] font-bold">
              ✓ SELECTED
            </p>
            <p className="text-xs text-[rgb(var(--foreground))] max-w-[150px] truncate">
              {selectedFile.name}
            </p>
            <p className="text-[8px] text-[rgb(var(--muted-foreground))]">
              {(selectedFile.size / 1024).toFixed(1)} KB
            </p>
          </div>
        ) : (
          <p className="text-[10px] text-[rgb(var(--muted-foreground))]">
            Click anywhere to browse
          </p>
        )}
      </div>
    </div>
  )
}
