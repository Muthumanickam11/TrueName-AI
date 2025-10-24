"use client"

import { Play, Copy, Check } from "lucide-react"
import { useState } from "react"

interface ResultCardProps {
  result: {
    original_name: string
    corrected_name: string
    native_script: string
    pronunciation?: string
    confidence?: number
  }
}

export default function ResultCard({ result }: ResultCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const playPronunciation = () => {
    if (result.pronunciation) {
      const utterance = new SpeechSynthesisUtterance(result.pronunciation)
      window.speechSynthesis.speak(utterance)
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Original Name */}
      <div className="p-4 bg-muted rounded-lg">
        <p className="text-sm text-muted-foreground mb-1">Original Name</p>
        <p className="text-xl font-semibold text-foreground">{result.original_name}</p>
      </div>

      {/* Corrected Name */}
      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
        <p className="text-sm text-green-700 mb-1">Corrected Name</p>
        <div className="flex items-center justify-between">
          <p className="text-2xl font-bold text-green-700">{result.corrected_name}</p>
          <button
            onClick={() => handleCopy(result.corrected_name)}
            className="p-2 hover:bg-green-100 rounded-lg transition-colors"
            title="Copy to clipboard"
          >
            {copied ? <Check size={20} className="text-green-600" /> : <Copy size={20} className="text-green-600" />}
          </button>
        </div>
      </div>

      {/* Native Script */}
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-700 mb-1">Native Script</p>
        <p className="text-xl font-semibold text-blue-900">{result.native_script}</p>
      </div>

      {/* Pronunciation */}
      {result.pronunciation && (
        <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-700 mb-1">Pronunciation</p>
              <p className="text-lg text-purple-900">{result.pronunciation}</p>
            </div>
            <button
              onClick={playPronunciation}
              className="p-3 bg-purple-200 hover:bg-purple-300 rounded-full transition-colors"
              title="Play pronunciation"
            >
              <Play size={20} className="text-purple-700" />
            </button>
          </div>
        </div>
      )}

      {/* Confidence Score */}
      {result.confidence !== undefined && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-sm text-amber-700 mb-2">Confidence Score</p>
          <div className="w-full bg-amber-200 rounded-full h-2">
            <div
              className="bg-amber-600 h-2 rounded-full transition-all"
              style={{ width: `${result.confidence * 100}%` }}
            ></div>
          </div>
          <p className="text-sm text-amber-700 mt-2">{Math.round(result.confidence * 100)}%</p>
        </div>
      )}
    </div>
  )
}
