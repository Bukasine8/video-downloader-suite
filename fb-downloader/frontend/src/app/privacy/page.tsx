"use client"

export default function Privacy() {
  return (
    <div className="w-full max-w-3xl mx-auto py-12">
      <div className="bg-surface-container-lowest rounded-lg shadow-sm p-card-padding md:p-stack-lg border border-outline-variant">
        <div className="mb-stack-lg text-center border-b border-outline-variant pb-stack-md">
          <h1 className="text-3xl font-bold text-on-surface mb-stack-sm">Privacy Policy</h1>
          <p className="text-sm text-on-surface-variant">Last updated: October 26, 2023</p>
        </div>
        <div className="space-y-stack-md text-on-surface-variant">
          <section>
            <h2 className="text-xl font-bold text-on-surface mb-stack-sm">1. Introduction</h2>
            <p className="text-sm">We respect your privacy and are committed to protecting your personal data.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-on-surface mb-stack-sm">2. Data We Collect</h2>
            <p className="text-sm">We may collect, use, store and transfer different kinds of personal data about you.</p>
          </section>
        </div>
      </div>
    </div>
  )
}
