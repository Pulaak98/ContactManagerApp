import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import ContactGrid from "../components/ContactGrid";
import type { Contact, ContactInput } from "../types/contact";
import {
  createContact,
  deleteContact,
  getContacts,
  updateContact,
} from "../api/contactApi";
import ContactModal from "../components/ContactModal";
import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);

  const loadContacts = async () => {
    try {
      setLoading(true);

      const data = await getContacts(search);

      setContacts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContacts();
  }, [search]);

  const handleSubmit = async (data: ContactInput) => {
    try {
      if (editingContact) {
        await updateContact(editingContact.id, data);
      } else {
        await createContact(data);
      }

      await loadContacts();
      setIsModalOpen(false);
    } catch (err) {
      if (err instanceof Error) {
        alert(err.message);
      }
    }
  };

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this contact?",
    );

    if (!confirmed) return;

    try {
      await deleteContact(id);

      await loadContacts();
    } catch (err) {
      console.error(err);
      alert("Failed to delete contact");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Navbar />

      <div className="mx-auto max-w-6xl p-6">
        <SearchBar
          search={search}
          setSearch={setSearch}
          openModal={() => {
            setEditingContact(null);
            setIsModalOpen(true);
          }}
        />

        {loading ? (
          <Loader />
        ) : contacts.length === 0 ? (
          <EmptyState />
        ) : (
          <ContactGrid
            contacts={contacts}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </div>
      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        editingContact={editingContact}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
