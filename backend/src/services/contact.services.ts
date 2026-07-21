import { createContact, deleteContact, findAllContacts, updateContact } from "../repositories/contact.repository.js";
import type { UpdateContactInput } from "../validations/contact.validation.js";


export const getAllContactsService = async (
     search?: string,
) => {
  return await findAllContacts(search);
};

export const createContactService = async (
  firstName: string,
  lastName: string,
  email: string,
  phone: string
) => {
  return await createContact(firstName, lastName, email, phone);
};

export const updateContactService = async (
  id: number,
  data: UpdateContactInput
) => {
  return await updateContact(id, data);
};



export const deleteContactService = async (id: number) => {
  return deleteContact(id);
};