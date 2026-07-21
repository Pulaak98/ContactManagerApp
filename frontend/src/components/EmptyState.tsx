import { FaAddressBook } from "react-icons/fa";

export default function EmptyState() {
  return (
    <div className="mt-24 flex flex-col items-center justify-center text-center">
      <FaAddressBook size={70} className="mb-4 text-slate-600" />

      <h2 className="text-2xl font-bold text-white">
        No Contacts Found
      </h2>

      <p className="mt-2 text-slate-400">
        Create your first contact to get started.
      </p>
    </div>
  );
}