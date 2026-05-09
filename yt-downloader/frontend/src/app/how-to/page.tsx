"use client"

import { motion } from "framer-motion"
import { PlayCircle, ContentCopy, Download, CheckCircle } from "lucide-react"

export default function HowToPage() {
  const steps = [
    {
      title: "Copy the YouTube URL",
      description: "Navigate to YouTube, find the video you want to download, and copy its URL from the address bar or share button.",
      icon: <ContentCopy className="w-6 h-6" />,
      color: "bg-blue-500/10 text-blue-500"
    },
    {
      title: "Paste the URL",
      description: "Return to YTDownloader and paste the copied link into the input field on the home page.",
      icon: <PlayCircle className="w-6 h-6" />,
      color: "bg-primary/10 text-primary"
    },
    {
      title: "Select Quality & Download",
      description: "Click 'Download', choose your preferred quality (720p or 1080p), and your video will start downloading immediately.",
      icon: <Download className="w-6 h-6" />,
      color: "bg-green-500/10 text-green-500"
    }
  ]

  return (
    <div className="w-full max-w-4xl flex flex-col gap-stack-lg">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center flex flex-col gap-base"
      >
        <h1 className="text-4xl font-bold text-on-surface">How to Download YouTube Videos</h1>
        <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
          Follow these three simple steps to save your favorite YouTube videos in high quality MP4 format.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-gutter mt-stack-md">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-surface-container-lowest rounded-xl p-stack-md shadow-ambient border border-outline/5 flex items-start gap-stack-md"
          >
            <div className={`p-4 rounded-full ${step.color} shrink-0`}>
              {step.icon}
            </div>
            <div className="flex flex-col gap-xs">
              <h3 className="text-xl font-bold text-on-surface">Step {index + 1}: {step.title}</h3>
              <p className="text-on-surface-variant leading-relaxed">{step.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-primary/5 border border-primary/10 rounded-xl p-stack-md text-center flex flex-col items-center gap-base"
      >
        <CheckCircle className="w-8 h-8 text-primary" />
        <h3 className="text-xl font-bold text-on-surface">Ready to start?</h3>
        <p className="text-on-surface-variant">Experience the fastest YouTube downloader on the web today.</p>
        <a 
          href="/" 
          className="bg-primary text-on-primary font-bold px-8 py-3 rounded-lg hover:brightness-110 transition-all active:scale-95 shadow-sm"
        >
          Go to Home
        </a>
      </motion.div>
    </div>
  )
}
