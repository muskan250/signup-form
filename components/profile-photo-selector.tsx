"use client"
import { Card } from "@/components/ui/card"
import { Check } from "lucide-react"

const PROFILE_AVATARS = [
  { id: "avatar-1", name: "Professional", emoji: "👨‍💼" },
  { id: "avatar-2", name: "Creative", emoji: "🎨" },
  { id: "avatar-3", name: "Tech", emoji: "👩‍💻" },
  { id: "avatar-4", name: "Student", emoji: "🎓" },
  { id: "avatar-5", name: "Artist", emoji: "🎭" },
  { id: "avatar-6", name: "Casual", emoji: "😊" },
  { id: "avatar-7", name: "Business", emoji: "👔" },
  { id: "avatar-8", name: "Trendy", emoji: "😎" },
]

interface ProfilePhotoSelectorProps {
  selectedAvatar: string
  onSelect: (avatarId: string) => void
  className?: string
}

export function ProfilePhotoSelector({ selectedAvatar, onSelect, className }: ProfilePhotoSelectorProps) {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-gray-700 mb-3">Profile Picture *</label>
      <div className="grid grid-cols-4 gap-3">
        {PROFILE_AVATARS.map((avatar) => (
          <Card
            key={avatar.id}
            className={`relative cursor-pointer transition-all hover:scale-105 ${
              selectedAvatar === avatar.id ? "ring-2 ring-blue-500 bg-blue-50" : "hover:shadow-md"
            }`}
            onClick={() => onSelect(avatar.id)}
          >
            <div className="p-4 text-center">
              <div className="text-2xl mb-1">{avatar.emoji}</div>
              <div className="text-xs text-gray-600">{avatar.name}</div>
            </div>
            {selectedAvatar === avatar.id && (
              <div className="absolute top-1 right-1 bg-blue-500 rounded-full p-1">
                <Check className="w-3 h-3 text-white" />
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}
