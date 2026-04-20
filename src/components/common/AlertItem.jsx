export default function AlertItem({ type, text }) {
  const color = {
    danger: "border-red-500",
    warning: "border-yellow-500",
    safe: "border-green-500",
  }[type];

  return (
    <div className={`p-3 bg-white/5 border-l-4 ${color} rounded`}>
      {text}
    </div>
  );
}