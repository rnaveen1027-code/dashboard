import { MongoClient } from "mongodb";
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);
let db;

async function connectDB() {
  try { 
    await client.connect();
    db = client.db("Machines"); 
    console.log("MongoDB connected");
  } catch (error) {
    console.error("DB Connect Failed", error);
  }
}
connectDB();

app.get("/Machines", async (req, res) => {
  try {
    const data = await db.collection("machine").find().toArray();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message }); 
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));