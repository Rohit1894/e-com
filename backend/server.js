import app from "./app.js";
import dotenv from "dotenv";

dotenv.config({ path: './backend/config/config.env' });

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.status(200).send("Hello from E-Commerce");
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});