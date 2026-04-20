import TipCard from "./common/TipCard";

export default function Tips() {
  return (
    <div className="p-6">
      <h2 className="font-bold mb-3">Safety Tips</h2>
      <div className="grid grid-cols-2 gap-3">
        <TipCard text="Never share OTP" />
        <TipCard text="Check URLs" />
      </div>
    </div>
  );
}