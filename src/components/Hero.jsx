export default function Hero() {
  return (
    <div className="text-center px-6 py-12">
      <div className="bg-gradient-to-r from-purple-600 to-pink-500 inline-block px-4 py-1 rounded-full text-xs font-bold mb-4">
        🛡️ Cyber Safety Agent · Hackathon 2026
      </div>

      <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-white via-purple-300 to-pink-400 text-transparent bg-clip-text mb-4">
        Fraud Detection Shield
      </h1>

      <p className="text-gray-400 max-w-xl mx-auto mb-6">
        Real-time protection from scam URLs, phone frauds & phishing emails.
      </p>

      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {["English", "हिन्दी", "தமிழ்", "తెలుగు"].map((lang) => (
          <span key={lang} className="px-3 py-1 text-xs rounded-full bg-white/10">
            {lang}
          </span>
        ))}
      </div>    
      <div className="flex max-w-xl mx-auto bg-white/10 rounded-full p-2">
        <input
          className="flex-1 bg-transparent outline-none px-3 text-sm"
          placeholder="Paste suspicious link..."
        />
        <button className="bg-purple-600 px-4 py-2 rounded-full text-sm">
          Scan
        </button>
      </div>
    </div>
  );
}