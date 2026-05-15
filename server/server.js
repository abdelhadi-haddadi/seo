import express from "express";
import cors from "cros";
import "dotenv/config";


const app = express();

app.use(cros());

app.use(express.json());

app.get('/' , (req, res) => res.send("server in running");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`server in running in port : ${PORT}`))
