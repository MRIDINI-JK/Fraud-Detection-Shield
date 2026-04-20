import NavItem from "./common/NavItem";

export default function BottomNav() {
  return (
    <div className="fixed bottom-0 w-full flex justify-around bg-white/5 py-3">
      <NavItem label="Home" />
      <NavItem label="Scan" />
      <NavItem label="Alerts" />
      <NavItem label="Settings" />
    </div>
  );
}