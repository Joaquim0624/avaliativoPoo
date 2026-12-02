import express from "express";
import cors from "cors";

import clientesRouter from "./routers/clientes.js";
import transacoesRouter from "./routers/transacoes.js";


const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("src/public"));

app.use("/api/clientes", clientesRouter);
app.use("/api/transacoes", transacoesRouter);


app.get("/", (req, res) => {
    res.json({ mensagem: "Tudo nos conformes!" });
});

const PORT = 3333;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});