import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

// loud environment variables from .env file 
dotenv.config();

//create an express application
const app = express();

//middlewares setup
app.use(cors());
app.use(express.json());

//
app.get("/", (req, res) => {
    res.send({ message: "bienvenue dans l'API de la bibliotheque !" });
});

//start sever
app.listen(process.env.server_port, () => {
    console.log(`L'API est lancé sur http://localhost:${process.env.server_port}`);

})