"use client"
import * as React from "react"

interface ProfileModalProps {
  open: boolean
  onClose: () => void
  user: { name: string; email: string }
}

export function ProfileModal({ open, onClose, user }: ProfileModalProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-[400px] rounded-lg bg-white p-6 shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Profile</h2>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>

        <button
          onClick={onClose}
          className="mt-6 w-full rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Close
        </button>
      </div>
    </div>
  )
}
