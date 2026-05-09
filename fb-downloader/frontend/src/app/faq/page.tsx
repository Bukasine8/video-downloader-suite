"use client"

import { motion } from "framer-motion"

export default function FAQ() {
  const faqs = [
    {
      q: "What is the maximum video quality I can download?",
      a: "You can download videos in up to 4K resolution, depending on the original source quality. If the original video was uploaded in 1080p, that will be the maximum quality available for download."
    },
    {
      q: "Can I convert videos directly to MP3?",
      a: "Yes, our tool supports direct conversion from video formats to high-quality MP3 audio files. Simply select the 'MP3' option before initiating the download."
    },
    {
      q: "Is this service completely free?",
      a: "Absolutely. FBDownloader is a free tool. We rely on unintrusive advertisements to keep the servers running."
    }
  ]

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-stack-lg">
      <section className="text-center mb-stack-lg">
        <h1 className="text-3xl md:text-5xl font-bold text-on-background mb-stack-sm">Frequently Asked Questions</h1>
        <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
          Got questions? We've got answers. Explore everything you need to know about downloading videos safely and efficiently.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-stack-md">
        <div className="md:col-span-8 bg-surface-container-lowest rounded-xl p-card-padding shadow-ambient">
          <div className="flex items-center gap-stack-sm mb-stack-md border-b border-surface-container-highest pb-stack-sm">
            <div className="bg-primary-container text-on-primary-container p-2 rounded-lg">
              <span className="material-symbols-outlined">high_quality</span>
            </div>
            <h2 className="text-xl font-bold text-on-surface">General Questions</h2>
          </div>
          <div className="flex flex-col gap-base">
            {faqs.map((faq, i) => (
              <details key={i} className="group border border-outline-variant rounded-lg overflow-hidden bg-surface-bright">
                <summary className="flex justify-between items-center p-stack-sm cursor-pointer hover:bg-surface-container-low transition-colors list-none">
                  <span className="font-bold text-on-surface">{faq.q}</span>
                  <span className="material-symbols-outlined text-outline transition-transform duration-300 group-open:rotate-180">expand_more</span>
                </summary>
                <div className="p-stack-sm pt-0 text-on-surface-variant border-t border-outline-variant bg-surface-container-lowest">
                  <p className="text-sm mt-stack-sm">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>

        <div className="md:col-span-4 bg-surface-container-low rounded-xl p-card-padding shadow-ambient flex flex-col justify-between h-fit">
          <div>
            <div className="flex items-center gap-stack-sm mb-stack-sm">
              <div className="bg-surface-variant text-on-surface-variant p-2 rounded-lg">
                <span className="material-symbols-outlined">shield_locked</span>
              </div>
              <h2 className="text-lg font-bold text-on-surface">Safety & Privacy</h2>
            </div>
            <p className="text-sm text-on-surface-variant mb-stack-md">
              We prioritize your security. Learn how we handle your data and ensure safe downloads.
            </p>
            <div className="space-y-stack-sm">
              <div className="bg-surface-container-lowest p-stack-sm rounded-lg border border-outline-variant">
                <h4 className="font-bold text-sm text-on-surface mb-1">Is my data logged?</h4>
                <p className="text-xs text-on-surface-variant">No, we do not log your IP address or save records of the videos you download.</p>
              </div>
              <div className="bg-surface-container-lowest p-stack-sm rounded-lg border border-outline-variant">
                <h4 className="font-bold text-sm text-on-surface mb-1">Are downloads safe?</h4>
                <p className="text-xs text-on-surface-variant">Yes, files are processed on secure servers and delivered directly.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
