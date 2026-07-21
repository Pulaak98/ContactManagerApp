import { useEffect, useState } from "react";
import type { Contact, ContactInput } from "../types/contact";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ContactInput) => Promise<void>;
  editingContact?: Contact | null;
}

export default function ContactModal({
  isOpen,
  onClose,
  onSubmit,
  editingContact,
}: Props) {
  const [form, setForm] = useState<ContactInput>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (editingContact) {
      setForm({
        firstName: editingContact.firstName,
        lastName: editingContact.lastName,
        email: editingContact.email,
        phone: editingContact.phone,
      });
    } else {
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
      });
    }
  }, [editingContact, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await onSubmit(form);

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-8 shadow-2xl"
      >
        <h2 className="mb-6 text-2xl font-bold text-white">
          {editingContact ? "Edit Contact" : "New Contact"}
        </h2>

        <div className="space-y-4">
          <input
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            placeholder="First Name"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
            autoComplete="off"
            required
          />

          <input
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            placeholder="Last Name"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
            autoComplete="off"
            required
          />

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
            autoComplete="off"
            required
          />

          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
            autoComplete="off"
            required
          />
        </div>

        <div className="mt-8 flex justify-end gap-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-slate-700 px-5 py-2 text-white"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="rounded-xl bg-emerald-500 px-6 py-2 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-emerald-400"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
