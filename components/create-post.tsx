"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function CreatePost({ currentUser, onClose, onCreate }: any) {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [image, setImage] = useState("")
  const [isBold, setIsBold] = useState(false)
  const [isItalic, setIsItalic] = useState(false)
  const [isUnderline, setIsUnderline] = useState(false)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) {
      alert("Заполните название и содержание поста")
      return
    }

    const newPost = {
      id: Date.now().toString(),
      title,
      content,
      image,
      likes: [],
      comments: [],
      createdAt: new Date().toISOString(),
    }

    onCreate(newPost)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl border-primary/20">
        <CardHeader className="flex flex-row items-center justify-between">
          <h2 className="text-2xl font-bold text-primary">Создать пост</h2>
          <Button onClick={onClose} variant="ghost" className="text-xl">
            ✕
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder="Название поста"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border-primary/20 focus:border-primary text-lg font-semibold"
          />

          <div className="space-y-2">
            <div className="flex gap-2 p-2 bg-muted/50 rounded-lg border border-primary/10">
              <Button
                size="sm"
                variant={isBold ? "default" : "ghost"}
                onClick={() => setIsBold(!isBold)}
                className="bg-primary text-white hover:bg-primary/90"
              >
                <strong>Ж</strong>
              </Button>
              <Button
                size="sm"
                variant={isItalic ? "default" : "ghost"}
                onClick={() => setIsItalic(!isItalic)}
                className="bg-primary text-white hover:bg-primary/90"
              >
                <em>К</em>
              </Button>
              <Button
                size="sm"
                variant={isUnderline ? "default" : "ghost"}
                onClick={() => setIsUnderline(!isUnderline)}
                className="bg-primary text-white hover:bg-primary/90"
              >
                <u>П</u>
              </Button>
            </div>

            <Textarea
              placeholder="Содержание поста..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="border-primary/20 focus:border-primary min-h-32 font-medium"
              style={{
                fontWeight: isBold ? "bold" : "normal",
                fontStyle: isItalic ? "italic" : "normal",
                textDecoration: isUnderline ? "underline" : "none",
              }}
            />
          </div>

          {image && (
            <div className="relative">
              <img
                src={image || "/placeholder.svg"}
                alt="Preview"
                className="w-full h-48 object-cover rounded-lg border border-primary/20"
              />
              <Button
                onClick={() => setImage("")}
                size="sm"
                className="absolute top-2 right-2 bg-destructive hover:bg-destructive/90 text-white"
              >
                ✕
              </Button>
            </div>
          )}

          <label className="cursor-pointer">
            <Input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            <div className="p-4 border-2 border-dashed border-primary/30 rounded-lg text-center hover:border-primary/50 transition-colors">
              <p className="text-muted-foreground">🖼️ Нажмите для загрузки изображения</p>
            </div>
          </label>

          <div className="flex gap-3 pt-4">
            <Button
              onClick={handleSubmit}
              className="flex-1 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white"
            >
              ✓ Опубликовать
            </Button>
            <Button
              onClick={onClose}
              variant="outline"
              className="flex-1 border-primary/20 text-primary hover:bg-primary/5 bg-transparent"
            >
              ✕ Отмена
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
