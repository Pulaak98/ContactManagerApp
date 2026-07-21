import { FaAddressBook } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-3">
          <FaAddressBook className="text-emerald-400" size={30} />

          <h1 className="text-3xl font-bold text-white">Contact Manager</h1>
        </div>
      </div>
    </nav>
  );
}
