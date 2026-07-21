import type { Contact } from "../types/contact";

interface Props {
  contact: Contact;
  onEdit: (contact: Contact) => void;
  onDelete: (id: number) => void;
}
export default function ContactCard({ contact, onEdit, onDelete }: Props) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-emerald-500">
      <h2 className="mb-3 text-xl font-bold text-white">
        {contact.firstName} {contact.lastName}
      </h2>

      <p className="mb-2 text-slate-300">{contact.email}</p>

      <p className="mb-6 text-slate-400">{contact.phone}</p>

      <div className="flex gap-3">
        <button
          onClick={() => onEdit(contact)}
          className="flex-1 rounded-lg bg-emerald-500 py-2 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-emerald-400"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(contact.id)}
          className="flex-1 rounded-lg bg-red-500 py-2 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-red-400"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
