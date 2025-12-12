"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function UserProfile({ currentUser, onUpdateUser }: any) {
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(currentUser.name)
  const [bio, setBio] = useState(currentUser.bio || "")
  const [avatar, setAvatar] = useState(currentUser.avatar)

  const handleSave = () => {
    onUpdateUser({
      ...currentUser,
      name,
      bio,
      avatar,
    })
    setIsEditing(false)
  }

  return (
    <div className="grid gap-6 max-w-3xl">
      <Card className="border-primary/20">
        <CardHeader className="flex flex-row items-center justify-between">
          <h2 className="text-2xl font-bold text-primary">Мой профиль</h2>
          <Button onClick={() => setIsEditing(!isEditing)} className="bg-primary hover:bg-primary/90 text-white">
            {isEditing ? "✕ Отмена" : "✏️ Редактировать"}
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-end gap-6">
            <div className="text-8xl">{avatar}</div>
            <div className="flex-1">
              {isEditing ? (
                <Input
                  value={avatar}
                  onChange={(e) => setAvatar(e.target.value)}
                  placeholder="Эмодзи"
                  className="border-primary/20 focus:border-primary"
                  maxLength={2}
                />
              ) : (
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="text-foreground">{currentUser.email}</p>
                </div>
              )}
            </div>
          </div>

          {isEditing ? (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">Имя</label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">О себе</label>
                <Textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Расскажите о себе..."
                  className="border-primary/20 focus:border-primary"
                />
              </div>
              <Button
                onClick={handleSave}
                className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white"
              >
                ✓ Сохранить
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Имя</p>
                <p className="text-lg font-semibold text-foreground">{name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">О себе</p>
                <p className="text-foreground">{bio || "Биография не указана"}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-primary/20">
        <CardHeader>
          <h2 className="text-xl font-bold text-primary">Статистика</h2>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
              <p className="text-2xl font-bold text-primary">{currentUser.posts?.length || 0}</p>
              <p className="text-sm text-muted-foreground">Постов</p>
            </div>
            <div className="p-4 bg-secondary/5 rounded-lg border border-secondary/20">
              <p className="text-2xl font-bold text-secondary">{currentUser.followers?.length || 0}</p>
              <p className="text-sm text-muted-foreground">Подписчиков</p>
            </div>
            <div className="p-4 bg-accent/5 rounded-lg border border-accent/20">
              <p className="text-2xl font-bold text-accent">{currentUser.following?.length || 0}</p>
              <p className="text-sm text-muted-foreground">На подписке</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {currentUser.posts && currentUser.posts.length > 0 && (
        <Card className="border-primary/20">
          <CardHeader>
            <h2 className="text-xl font-bold text-primary">Мои посты</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            {currentUser.posts.map((post: any) => (
              <div key={post.id} className="p-4 bg-muted/50 rounded-lg border border-primary/10">
                <h3 className="font-semibold text-foreground">{post.title}</h3>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{post.content}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
