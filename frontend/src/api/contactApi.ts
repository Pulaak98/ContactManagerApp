import type { Contact, ContactInput } from "../types/contact";

const API_URL = `${import.meta.env.VITE_API_URL}/contacts`;

export const getContacts = async (search = ""): Promise<Contact[]> => {
  const params = new URLSearchParams();

  if (search) params.append("search", search);

  const response = await fetch(`${API_URL}?${params.toString()}`);

  if (!response.ok) {
    throw new Error("Failed to fetch contacts");
  }

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.message);
  }

  return result.data;
};

export async function createContact(data: ContactInput) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const result = await res.json();
    throw new Error(result.message);
  }

  return res.json();
}

export async function updateContact(id: number, data: ContactInput) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const result = await res.json();
    throw new Error(result.message);
  }

  return res.json();
}
export async function deleteContact(id: number) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const result = await res.json();
    throw new Error(result.message);
  }

  return res.json();
}
