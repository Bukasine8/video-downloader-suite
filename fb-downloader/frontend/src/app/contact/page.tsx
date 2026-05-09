"use client"

export default function Contact() {
  return (
    <div className="w-full max-w-2xl mx-auto py-12 px-gutter">
      <div className="text-center mb-stack-lg">
        <h1 className="text-3xl md:text-5xl font-bold text-on-background mb-4">Get in Touch</h1>
        <p className="text-lg text-on-surface-variant">We're here to help and answer any question you might have.</p>
      </div>

      <div className="bg-surface-container-lowest rounded-xl shadow-ambient p-card-padding border border-outline-variant">
        <div className="flex items-center gap-stack-sm mb-stack-md pb-stack-sm border-b border-outline-variant">
          <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-primary">
            <span className="material-symbols-outlined">mail</span>
          </div>
          <div>
            <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1">Support Email</h3>
            <a className="text-sm font-bold text-primary hover:underline" href="mailto:support@fbdownloader.com">support@fbdownloader.com</a>
          </div>
        </div>

        <form className="flex flex-col gap-stack-sm">
          <div className="flex flex-col gap-base">
            <label className="text-xs font-bold text-on-surface" htmlFor="name">Name</label>
            <input 
              className="h-12 px-4 border border-outline-variant rounded-lg bg-surface-container-lowest text-sm text-on-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" 
              id="name" name="name" placeholder="John Doe" type="text"
            />
          </div>
          <div className="flex flex-col gap-base">
            <label className="text-xs font-bold text-on-surface" htmlFor="email">Email Address</label>
            <input 
              className="h-12 px-4 border border-outline-variant rounded-lg bg-surface-container-lowest text-sm text-on-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" 
              id="email" name="email" placeholder="john@example.com" type="email"
            />
          </div>
          <div className="flex flex-col gap-base">
            <label className="text-xs font-bold text-on-surface" htmlFor="message">Message</label>
            <textarea 
              className="p-4 border border-outline-variant rounded-lg bg-surface-container-lowest text-sm text-on-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none" 
              id="message" name="message" placeholder="How can we help you?" rows={4}
            />
          </div>
          <button className="mt-4 bg-primary text-on-primary font-bold h-12 rounded-lg hover:bg-primary-container transition-all shadow-ambient active:scale-95 flex items-center justify-center gap-2" type="submit">
            <span>Send Message</span>
            <span className="material-symbols-outlined text-[18px]">send</span>
          </button>
        </form>
      </div>
    </div>
  )
}
