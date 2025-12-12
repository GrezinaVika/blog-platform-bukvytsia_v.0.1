"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function PostCard({ post, currentUser, onLike, onComment, userLiked, isOwner, onEdit, onDelete }: any) {
  const [showComments, setShowComments] = useState(false)
  const [commentText, setCommentText] = useState("")
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(post.title)
  const [editContent, setEditContent] = useState(post.content)

  const handleComment = () => {
    if (commentText.trim()) {
      onComment(commentText)
      setCommentText("")
    }
  }

  const handleSaveEdit = () => {
    if (editTitle.trim() && editContent.trim()) {
      onEdit({
        ...post,
        title: editTitle,
        content: editContent,
      })
      setIsEditing(false)
    }
  }

  return (
    <Card className="border-primary/20 hover:border-primary/40 transition-colors">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl">{post.authorAvatar}</div>
            <div>
              <p className="font-semibold text-foreground">{post.authorName}</p>
              <p className="text-xs text-muted-foreground">{post.authorEmail}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">
              {new Date(post.createdAt).toLocaleDateString("ru-RU")}
            </span>
            {isOwner && (
              <div className="flex gap-1">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setIsEditing(true)}
                  className="text-blue-500 hover:text-blue-600"
                >
                  ✏️
                </Button>
                <Button size="sm" variant="ghost" onClick={onDelete} className="text-red-500 hover:text-red-600">
                  🗑️
                </Button>
              </div>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {isEditing ? (
          <div className="space-y-3 p-4 bg-muted/50 rounded-lg border border-primary/20">
            <Input
              placeholder="Название поста"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="border-primary/20 focus:border-primary font-semibold"
            />
            <Textarea
              placeholder="Содержание поста..."
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className="border-primary/20 focus:border-primary min-h-24"
            />
            <div className="flex gap-2">
              <Button onClick={handleSaveEdit} className="bg-primary hover:bg-primary/90 text-white flex-1" size="sm">
                ✓ Сохранить
              </Button>
              <Button
                onClick={() => setIsEditing(false)}
                variant="outline"
                className="border-primary/20 flex-1"
                size="sm"
              >
                ✕ Отмена
              </Button>
            </div>
          </div>
        ) : (
          <>
            <h2 className="text-xl font-bold text-foreground">{post.title}</h2>
            <p className="text-foreground whitespace-pre-wrap">{post.content}</p>

            {post.image && (
              <img
                src={post.image || "/placeholder.svg"}
                alt={post.title}
                className="w-full h-64 object-cover rounded-lg border border-primary/20"
              />
            )}
          </>
        )}

        {!isEditing && (
          <>
            <div className="flex items-center gap-4 pt-4 border-t border-primary/10">
              <Button
                size="sm"
                variant="ghost"
                onClick={onLike}
                className={`gap-2 ${userLiked ? "text-red-500" : "text-muted-foreground"}`}
              >
                {userLiked ? "❤️" : "🤍"} {post.likes?.length || 0}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setShowComments(!showComments)}
                className="gap-2 text-muted-foreground"
              >
                💬 {post.comments?.length || 0}
              </Button>
            </div>

            {showComments && (
              <div className="space-y-3 pt-4 border-t border-primary/10">
                <div className="max-h-64 overflow-y-auto space-y-2">
                  {(post.comments || []).map((comment: any) => (
                    <div key={comment.id} className="bg-muted/50 p-3 rounded-lg">
                      <p className="text-sm font-semibold text-foreground">{comment.authorName}</p>
                      <p className="text-sm text-foreground">{comment.text}</p>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Input
                    placeholder="Комментарий..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleComment()}
                    className="border-primary/20 focus:border-primary"
                  />
                  <Button onClick={handleComment} className="bg-primary hover:bg-primary/90 text-white" size="sm">
                    💬
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  )
}
