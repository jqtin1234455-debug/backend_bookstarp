import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import bookRoute from "./route/book.route.js";
import userRoute from "./route/user.route.js";

const app = express();

dotenv.config();

const PORT = process.env.PORT || 4000;
const URI = process.env.MONGODB_URI || process.env.MongoDBURI;

// MongoDB connect

if (!URI) {
  console.error("MONGODB_URI is not configured");
  process.exit(1);
}

mongoose
  .connect(URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  });

//defining route

// cors middleware bhi hota hai

const corsOrigins = (process.env.CORS_ORIGINS || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim());
app.use(cors({ origin: corsOrigins }));
app.use(express.json());



app.use("/book", bookRoute );
app.use("/user", userRoute );

app.listen(PORT, () => {
  console.log(`Server is  listening on port ${PORT}`);
});
