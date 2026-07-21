import prisma from "../config/prisma.js";
import type { UpdateContactInput } from "../validations/contact.validation.js";

export const findAllContacts = async (
  search?: string,
) => {
  return prisma.contact.findMany({
    where: {
      ...(search && {
        firstName: {
          contains: search,
          mode: "insensitive",
        },
      }),

   
    },

    orderBy: {
      createdAt: "desc",
    },
  });
};


export const createContact = async (
  firstName: string,
  lastName: string,
  email: string,
  phone: string
) => {
  return await prisma.contact.create({
    data: {
      firstName,
      lastName,
      email,
      phone,
    },
  });
};

export const updateContact = async (
  id: number,
  data: UpdateContactInput
) => {
  return prisma.contact.update({
    where: {
      id,
    },
    data,
  });
};

export const deleteContact = async (id: number) => {
  return prisma.contact.delete({
    where: {
      id,
    },
  });
};