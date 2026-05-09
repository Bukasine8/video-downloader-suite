"use client"

export default function HowTo() {
  const steps = [
    {
      title: "Locate the Video on Facebook",
      desc: "Scroll through your feed, visit a page, or search for the specific video you want to download. Make sure the post is public.",
      icon: "play_circle"
    },
    {
      title: "Open the Share Menu",
      desc: "Click or tap the 'Share' button located directly underneath the video player. This will open a menu with various sharing options.",
      icon: "share"
    },
    {
      title: "Select 'Copy Link'",
      desc: "In the share menu, look for the option that says 'Copy Link' or 'Copy URL'. Clicking this will save the video's direct link to your clipboard.",
      icon: "link"
    },
    {
      title: "Paste into FBDownloader",
      desc: "Return to FBDownloader, paste the copied link into the input field at the top of the page, and click the Download button to begin.",
      icon: "download"
    }
  ]

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col items-center">
      <div className="text-center mb-stack-lg max-w-2xl">
        <h1 className="text-3xl md:text-5xl font-bold text-on-surface mb-stack-sm">How to Find and Copy Facebook Video Links</h1>
        <p className="text-lg text-on-surface-variant">Follow these simple steps to grab the URL of any public Facebook video.</p>
      </div>
      
      <div className="w-full flex flex-col gap-stack-lg">
        {steps.map((step, i) => (
          <div key={i} className="bg-surface-container-lowest rounded-lg shadow-ambient p-card-padding flex flex-col md:flex-row gap-stack-md items-start border border-outline-variant">
            <div className="flex-shrink-0 bg-primary-container text-on-primary-container w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shadow-sm">
              {i + 1}
            </div>
            <div className="flex-grow">
              <h2 className="text-xl font-bold text-on-surface mb-stack-sm">{step.title}</h2>
              <p className="text-sm text-on-surface-variant mb-stack-md">{step.desc}</p>
              <div className="w-full h-48 bg-surface-variant rounded border border-outline-variant flex items-center justify-center relative overflow-hidden">
                <span className="material-symbols-outlined text-primary-container z-10 text-6xl opacity-50">{step.icon}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
