"use client"

import { motion } from "framer-motion"
import { HelpCircle, ChevronDown } from "lucide-react"
import { useState } from "react"

export default function FAQPage() {
  const faqs = [
    {
      question: "Is YTDownloader free to use?",
      answer: "Yes, YTDownloader is 100% free. We don't require any subscription or registration to download videos."
    },
    {
      question: "What video qualities are supported?",
      answer: "We strictly support 720p and 1080p high-definition downloads. If a video is only available in lower qualities like 480p, our system will notify you that it doesn't meet our quality standards."
    },
    {
      question: "Why can't I download some videos?",
      answer: "If you see an error, it's likely because the video doesn't have a 720p or 1080p MP4 version available on YouTube's servers, or it is age-restricted/private."
    },
    {
      question: "Which file formats can I download?",
      answer: "We exclusively use the MP4 format to ensure maximum compatibility across all smartphones, tablets, and computers."
    },
    {
      question: "Is it safe to use this downloader?",
      answer: "Absolutely. We don't store your personal data or keep copies of the videos you download. Our connection is encrypted via SSL."
    }
  ]

  return (
    <div className="w-full max-w-3xl flex flex-col gap-stack-lg">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center flex flex-col gap-base"
      >
        <h1 className="text-4xl font-bold text-on-surface">Frequently Asked Questions</h1>
        <p className="text-lg text-on-surface-variant">
          Everything you need to know about downloading videos with YTDownloader.
        </p>
      </motion.div>

      <div className="flex flex-col gap-base mt-stack-md">
        {faqs.map((faq, index) => (
          <FAQItem key={index} faq={faq} index={index} />
        ))}
      </div>
    </div>
  )
}

function FAQItem({ faq, index }: { faq: any, index: number }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-surface-container-lowest rounded-xl border border-outline/5 overflow-hidden shadow-sm"
    >
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-stack-md flex items-center justify-between text-left hover:bg-primary/5 transition-colors"
      >
        <span className="font-bold text-on-surface">{faq.question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
        >
          <ChevronDown className="w-5 h-5 text-outline" />
        </motion.div>
      </button>
      
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <div className="p-stack-md pt-0 text-on-surface-variant leading-relaxed border-t border-outline/5">
          {faq.answer}
        </div>
      </motion.div>
    </motion.div>
  )
}
