"use client"

import { motion } from "framer-motion"

interface VideoFormat {
  format_id: string
  resolution: string
  ext: string
  url: string
  filesize: number | null
  quality: string
}

interface VideoInfo {
  title: string
  thumbnail: string
  duration: number | null
  formats: VideoFormat[]
  source: string
}

function formatBytes(bytes: number | null): string {
  if (bytes === null || bytes === 0) return ""
  const k = 1024
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i]
}

export function VideoCard({ info }: { info: VideoInfo }) {
  if (!info) return null

  // Function to get the proxied download URL
  const getDownloadUrl = (directUrl: string, title: string) => {
    const backendUrl = "http://127.0.0.1:8000/api/download";
    const params = new URLSearchParams({
      url: directUrl,
      filename: title
    });
    return `${backendUrl}?${params.toString()}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-surface-container-lowest rounded-xl shadow-ambient overflow-hidden border border-outline-variant w-full"
    >
      <div className="grid md:grid-cols-5 gap-0">
        <div className="md:col-span-2 relative aspect-video md:aspect-auto min-h-[200px]">
          {info.thumbnail ? (
            <img 
              src={info.thumbnail} 
              alt={info.title} 
              className="object-cover w-full h-full"
            />
          ) : (
            <div className="w-full h-full bg-surface-container flex items-center justify-center">
              <span className="material-symbols-outlined text-outline text-4xl">movie</span>
            </div>
          )}
          {info.duration && (
            <div className="absolute bottom-3 right-3 bg-black/70 px-2 py-1 rounded text-[10px] font-bold text-white flex items-center gap-1 backdrop-blur-md">
              <span className="material-symbols-outlined text-[14px]">schedule</span>
              {Math.floor(info.duration / 60)}:{String(Math.floor(info.duration % 60)).padStart(2, '0')}
            </div>
          )}
        </div>
        <div className="md:col-span-3 p-card-padding flex flex-col gap-base">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-on-surface line-clamp-2 leading-tight">
              {info.title}
            </h2>
            <div className="flex items-center gap-2">
              <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                <span className="material-symbols-outlined text-[12px]">info</span>
                {info.source}
              </span>
            </div>
          </div>

          <div className="mt-2 space-y-3">
            <h4 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">
              Download Options
            </h4>
            <div className="grid grid-cols-1 gap-2">
              {info.formats.length > 0 ? (
                info.formats.map((format, i) => (
                  <a 
                    key={i}
                    href={getDownloadUrl(format.url, info.title)} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center justify-between px-4 h-14 bg-surface-container-low hover:bg-primary hover:text-on-primary rounded-lg transition-all border border-outline-variant group"
                  >
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold">{format.quality} ({format.resolution})</span>
                        <span className="text-[10px] bg-outline-variant/20 px-1.5 py-0.5 rounded uppercase font-bold">
                          {format.ext}
                        </span>
                      </div>
                      <span className="text-[11px] opacity-60">
                        {formatBytes(format.filesize) || "Size unknown"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                       <span className="material-symbols-outlined text-[20px] group-hover:translate-y-0.5 transition-transform">download</span>
                    </div>
                  </a>
                ))
              ) : (
                <p className="text-sm text-on-surface-variant italic">
                  No direct download links found.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
