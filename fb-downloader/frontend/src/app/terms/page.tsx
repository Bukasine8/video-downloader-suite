"use client"

export default function Terms() {
  return (
    <div className="w-full max-w-3xl mx-auto py-12">
      <div className="bg-surface rounded-lg shadow-sm p-card-padding md:p-stack-lg border border-outline-variant">
        <div className="mb-stack-lg border-b border-outline-variant pb-stack-md">
          <h1 className="text-3xl font-bold text-primary mb-stack-sm">Terms and Conditions</h1>
          <p className="text-sm text-on-surface-variant">Last updated: October 26, 2023</p>
        </div>
        <div className="space-y-stack-md text-on-background">
          <section>
            <h2 className="text-xl font-bold text-primary mb-stack-sm">1. Introduction</h2>
            <p className="text-sm mb-4">Welcome to FBDownloader. These Terms and Conditions govern your use of our website and services.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-primary mb-stack-sm">2. Use of Service</h2>
            <p className="text-sm mb-4">Our service allows you to download videos from Facebook for personal, non-commercial use only.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-primary mb-stack-sm">3. Intellectual Property</h2>
            <p className="text-sm mb-4">FBDownloader does not claim ownership of any content downloaded through our service.</p>
          </section>
        </div>
      </div>
    </div>
  )
}
