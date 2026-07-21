import { Router } from "express";
import { createContact, deleteContact, getAllContacts, updateContact } from "../controllers/contact.controller.js";



const router = Router();

router.get("/", getAllContacts);
router.post("/", createContact);
router.patch("/:id", updateContact);
router.delete("/:id", deleteContact);

export default router;