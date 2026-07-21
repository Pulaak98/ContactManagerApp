export interface Contact {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  createdAt: string;
  updatedAt: string;
}

export type ContactInput = Omit<
  Contact,
  "id" | "createdAt" | "updatedAt"
>;