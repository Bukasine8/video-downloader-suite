"use client"

import { motion } from "framer-motion"
import { ShieldCheck } from "lucide-react"

export default function TermsPage() {
  return (
    <div className="w-full max-w-4xl flex flex-col gap-stack-lg bg-surface-container-lowest rounded-xl p-stack-lg border border-outline/5 shadow-ambient">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-base border-b border-outline/10 pb-stack-sm mb-stack-sm"
      >
        <ShieldCheck className="w-10 h-10 text-primary" />
        <h1 className="text-3xl font-bold text-on-surface">Terms of Service</h1>
      </motion.div>

      <div className="flex flex-col gap-stack-md text-on-surface-variant leading-relaxed">
        <section className="flex flex-col gap-base">
          <h2 className="text-xl font-bold text-on-surface">1. Acceptance of Terms</h2>
          <p>By accessing and using YTDownloader, you agree to be bound by these Terms of Service and all applicable laws and regulations.</p>
        </section>

        <section className="flex flex-col gap-base">
          <h2 className="text-xl font-bold text-on-surface">2. Use License</h2>
          <p>YTDownloader is a tool for personal, non-commercial use only. You are solely responsible for ensuring that your use of the service complies with YouTube's Terms of Service and copyright laws.</p>
        </section>

        <section className="flex flex-col gap-base">
          <h2 className="text-xl font-bold text-on-surface">3. Content Responsibility</h2>
          <p>We do not host or store any videos on our servers. The service provides a gateway to download content directly from the source providers. Users must have the right to download the content they request.</p>
        </section>

        <section className="flex flex-col gap-base">
          <h2 className="text-xl font-bold text-on-surface">4. Disclaimer</h2>
          <p>The materials on YTDownloader are provided "as is". We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties or conditions of merchantability.</p>
        </section>
      </div>
    </div>
  )
}
