export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          Discord Productivity
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Search your Discord voice channel transcripts instantly
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Never lose a decision made in voice chat again. Auto-transcribe every voice channel and search across all conversations in seconds.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Get Started — $15/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-4">Connect your Discord server in minutes. Cancel anytime.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-3 gap-4 mb-20">
        {[
          { icon: "🎙️", title: "Real-time transcription", desc: "Whisper AI captures every word as it's spoken" },
          { icon: "🔍", title: "Instant search", desc: "Full-text search across all your voice archives" },
          { icon: "🔒", title: "Discord OAuth", desc: "Secure login — only your server's members" }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">{f.icon}</div>
            <div className="text-white font-medium text-sm mb-1">{f.title}</div>
            <div className="text-[#8b949e] text-xs">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-xl p-8 max-w-sm mx-auto">
          <div className="text-[#58a6ff] font-semibold text-sm mb-2">Pro</div>
          <div className="text-4xl font-bold text-white mb-1">$15<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need for your Discord community</p>
          <ul className="space-y-3 mb-8">
            {[
              "Unlimited voice channel monitoring",
              "Full-text transcript search",
              "Discord OAuth authentication",
              "Up to 10 servers",
              "30-day transcript history",
              "Export transcripts as text"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Start now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does the transcription work?",
              a: "Our Discord bot joins your voice channels and streams audio to OpenAI Whisper, which converts speech to text in real-time. Transcripts are stored and indexed for instant search."
            },
            {
              q: "Is my server's audio private?",
              a: "Yes. Audio is processed in real-time and never stored — only the text transcripts are saved. You control which channels are monitored and can delete transcripts at any time."
            },
            {
              q: "What Discord permissions does the bot need?",
              a: "The bot requires Connect and Speak permissions in the voice channels you want to monitor, plus Read Messages to post transcript summaries. No admin permissions needed."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="text-white font-medium mb-2">{item.q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm">
        © {new Date().getFullYear()} Discord Voice Transcript Search. All rights reserved.
      </footer>
    </main>
  );
}
