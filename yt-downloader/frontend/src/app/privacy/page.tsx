"use client"

import { motion } from "framer-motion"
import { Lock } from "lucide-react"

export default function PrivacyPage() {
  return (
    <div className="w-full max-w-4xl flex flex-col gap-stack-lg bg-surface-container-lowest rounded-xl p-stack-lg border border-outline/5 shadow-ambient">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-base border-b border-outline/10 pb-stack-sm mb-stack-sm"
      >
        <Lock className="w-10 h-10 text-primary" />
        <h1 className="text-3xl font-bold text-on-surface">Privacy Policy</h1>
      </motion.div>

      <div className="flex flex-col gap-stack-md text-on-surface-variant leading-relaxed">
        <section className="flex flex-col gap-base">
          <h2 className="text-xl font-bold text-on-surface">1. Data Collection</h2>
          <p>YTDownloader does not require user registration and we do not collect personal identification information from our users. Your IP address and browser type may be processed temporarily to facilitate the download service but are not stored permanently.</p>
        </section>

        <section className="flex flex-col gap-base">
          <h2 className="text-xl font-bold text-on-surface">2. Cookies</h2>
          <p>We may use essential cookies to maintain your session preferences (like theme settings). These cookies do not track your activity on other websites.</p>
        </section>

        <section className="flex flex-col gap-base">
          <h2 className="text-xl font-bold text-on-surface">3. Video Content</h2>
          <p>We do not keep records of the URLs you paste or the videos you download. The processing happens in real-time and all data associated with a specific download request is purged immediately after the session ends.</p>
        </section>

        <section className="flex flex-col gap-base">
          <h2 className="text-xl font-bold text-on-surface">4. Third-Party Links</h2>
          <p>Our service links to YouTube content. Once you leave our site, we have no control over the privacy practices of other websites.</p>
        </section>
      </div>
    </div>
  )
}
