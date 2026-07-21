import type { Request, Response } from "express";
import { createContactService, deleteContactService, getAllContactsService, updateContactService } from "../services/contact.services.js";
import { contactIdSchema, createContactSchema, updateContactSchema } from "../validations/contact.validation.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getAllContacts = asyncHandler(async (
  req: Request,
  res: Response
) => {

   const search = req.query.search as string | undefined;

  const contacts = await getAllContactsService(search);

  res.json({
    success: true,
    data: contacts,
  });
});

export const createContact = asyncHandler(async (
  req: Request,
  res: Response
) => {
  const result = createContactSchema.safeParse(req.body);

if (!result.success) {
  return res.status(400).json({
    success: false,
    errors: result.error.flatten().fieldErrors,
  });
}

const { firstName, lastName, email, phone } = result.data;
   const contact = await createContactService(firstName, lastName, email, phone);

  res.status(201).json({
    success: true,
    data: contact,
  });
});

export const updateContact = asyncHandler(async (
  req: Request,
  res: Response
) => {
const { id } = contactIdSchema.parse(req.params);

  const result = updateContactSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      errors: result.error.flatten().fieldErrors,
    });
  }

  const { firstName, lastName, email, phone } = result.data;

  const contact = await updateContactService(id, result.data);

  res.json({
    success: true,
    data: contact,
  });
});


export const deleteContact = asyncHandler(async (
  req: Request,
  res: Response
) => {
const { id } = contactIdSchema.parse(req.params);

  await deleteContactService(id);

  res.status(200).json({
    success: true,
    message: "Contact deleted successfully",
  });
});