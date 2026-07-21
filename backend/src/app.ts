import express from "express";
import cors from "cors";
import contactRoutes from "./routes/contact.routes.js";
import errorHandler from "./middleware/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());


app.use("/contacts",contactRoutes);

app.get("/", (_req, res) => {
  res.send("Contact Manager API is running");
});


app.use(errorHandler);

export default app;