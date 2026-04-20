import AlertItem from "./common/AlertItem";

export default function Alerts() {
  return (
    <div className="p-6">
      <h2 className="font-bold mb-3">Live Alerts</h2>
      <div className="space-y-2">
        <AlertItem type="danger" text="Malware URL detected" />
        <AlertItem type="warning" text="Suspicious call" />
        <AlertItem type="safe" text="Safe UPI link" />
      </div>
    </div>
  );
}