export default function Stats() {
  const stats = [
    { num: "1.2K", label: "Scams Blocked" },
    { num: "98%", label: "Detection" },
    { num: "6", label: "Languages" },
  ];

  return (
    <div className="grid grid-cols-3 gap-4 px-6">
      {stats.map((s) => (
        <div key={s.label} className="bg-white/5 p-4 rounded-xl text-center">
          <div className="text-xl font-bold">{s.num}</div>
          <div className="text-xs text-gray-400">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
