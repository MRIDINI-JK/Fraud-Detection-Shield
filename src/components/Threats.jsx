export default function Threats() {
  const items = [
    { title: "Malicious URLs", icon: "🔗" },
    { title: "Phone Scams", icon: "📞" },
    { title: "Fake Emails", icon: "📧" },
  ];

  return (
    <div className="p-6">
      <h2 className="font-bold mb-3">Threat Categories</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {items.map((i) => (
          <div key={i.title} className="bg-white/5 p-4 rounded-xl">
            <div className="text-2xl">{i.icon}</div>
            <div className="mt-2 text-sm">{i.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

