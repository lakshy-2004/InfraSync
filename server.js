import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./Database/connectDB.js";
import auth from "./routes/auth.js";
import post from "./routes/createPost.js";
import user from "./routes/user.js";

import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());

// Connect DB
connectDB();


app.use("/api/v1", auth);
app.use("/api/v2", post);
app.use("/api/v3", user);


app.use(express.static(path.join(__dirname, "./frontend/dist")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "./frontend/dist/index.html"), (err) => {
    if (err) res.status(500).send(err);
  });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
