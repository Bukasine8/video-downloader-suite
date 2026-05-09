"use client"

import { useState } from "react"
import { VideoCard } from "@/components/VideoCard"
import { motion, AnimatePresence } from "framer-motion"

export default function Home() {
  const [url, setUrl] = useState("")
  const [loading, setLoading] = useState(false)
  const [videoInfo, setVideoInfo] = useState<any>(null)
  const [error, setError] = useState("")

  const handleExtract = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    if (!url) return
    setLoading(true)
    setError("")
    setVideoInfo(null)

    try {
      const response = await fetch("http://127.0.0.1:8000/api/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.detail || "Failed to extract video info")
      }
      
      const data = await response.json()
      setVideoInfo(data)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText()
      setUrl(text)
    } catch (err) {
      console.error("Failed to read clipboard:", err)
    }
  }

  return (
    <div className="w-full flex flex-col items-center gap-stack-lg">
      {/* Utility Card Container */}
      <section className="w-full max-w-3xl bg-surface-container-lowest rounded-xl shadow-ambient p-card-padding md:p-stack-lg text-center flex flex-col gap-stack-md">
        <div className="flex flex-col gap-base">
          <h1 className="text-3xl md:text-4xl font-bold text-on-surface">Download Facebook Videos</h1>
          <p className="text-lg text-on-surface-variant max-w-xl mx-auto">
            Paste the URL of the Facebook video you want to save. Fast, free, and secure.
          </p>
        </div>

        {/* Input Area */}
        <form onSubmit={handleExtract} className="flex flex-col md:flex-row gap-base mt-stack-sm w-full max-w-2xl mx-auto relative group">
          <div className="relative flex-grow flex items-center bg-surface-container-lowest border border-outline-variant rounded-lg h-12 transition-all px-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
            <span className="material-symbols-outlined text-outline mr-2">link</span>
            <input 
              aria-label="Video URL Input" 
              className="w-full h-full bg-transparent border-none focus:ring-0 text-sm text-on-surface placeholder:text-outline-variant outline-none" 
              placeholder="Paste Facebook video URL here..." 
              required 
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            <div className="flex items-center gap-1">
              {url && (
                <button 
                  type="button" 
                  className="text-outline-variant hover:text-on-surface transition-colors"
                  onClick={() => setUrl("")}
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              )}
              <button 
                type="button"
                className="flex items-center gap-1 px-2 py-1 bg-surface-container text-primary text-[10px] font-bold rounded uppercase hover:bg-primary-container hover:text-on-primary transition-all border border-outline-variant/30"
                onClick={handlePaste}
              >
                <span className="material-symbols-outlined text-[14px]">content_paste</span>
                Paste
              </button>
            </div>
          </div>
          <button 
            className="h-12 px-stack-md bg-primary text-on-primary font-bold rounded-lg hover:bg-primary-container transition-all shadow-sm whitespace-nowrap flex items-center justify-center gap-2 active:scale-95 disabled:opacity-70" 
            type="submit"
            disabled={loading}
          >
            {loading ? (
              <span className="material-symbols-outlined animate-spin">progress_activity</span>
            ) : (
              <>
                <span className="material-symbols-outlined">download</span>
                Download
              </>
            )}
          </button>
        </form>

        <div className="text-xs font-medium text-on-surface-variant flex items-center justify-center gap-2 mt-2">
          <span className="material-symbols-outlined text-[16px] text-[#00a651]">check_circle</span>
          100% Free & Secure
        </div>

        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4"
            >
              <div className="p-4 bg-destructive/10 border border-destructive/20 text-destructive rounded-lg text-sm font-medium">
                {error}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Results Section */}
      <AnimatePresence>
        {videoInfo && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-3xl"
          >
            <VideoCard info={videoInfo} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* How it works Bento Grid */}
      <section className="w-full max-w-4xl mt-stack-lg flex flex-col gap-stack-md">
        <h2 className="text-2xl font-bold text-center text-on-surface">How it works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {/* Step 1 */}
          <div className="bg-surface-container-lowest rounded-lg shadow-ambient p-card-padding flex flex-col items-center text-center gap-stack-sm border border-transparent hover:border-primary-container transition-colors">
            <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-primary mb-2">
              <span className="material-symbols-outlined text-[24px]">content_copy</span>
            </div>
            <h3 className="text-lg font-bold text-on-surface">1. Copy URL</h3>
            <p className="text-sm text-on-surface-variant">
              Find the video on Facebook, click share, and select "Copy Link".
            </p>
          </div>
          {/* Step 2 */}
          <div className="bg-surface-container-lowest rounded-lg shadow-ambient p-card-padding flex flex-col items-center text-center gap-stack-sm border border-transparent hover:border-primary-container transition-colors">
            <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-primary mb-2">
              <span className="material-symbols-outlined text-[24px]">input</span>
            </div>
            <h3 className="text-lg font-bold text-on-surface">2. Paste Link</h3>
            <p className="text-sm text-on-surface-variant">
              Paste the copied URL into the input field at the top of this page.
            </p>
          </div>
          {/* Step 3 */}
          <div className="bg-surface-container-lowest rounded-lg shadow-ambient p-card-padding flex flex-col items-center text-center gap-stack-sm border border-transparent hover:border-primary-container transition-colors">
            <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-primary mb-2">
              <span className="material-symbols-outlined text-[24px]">download_done</span>
            </div>
            <h3 className="text-lg font-bold text-on-surface">3. Download</h3>
            <p className="text-sm text-on-surface-variant">
              Click "Download" and choose your preferred video quality to save.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
