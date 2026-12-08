import express from "express";
import axios from "axios";

const cotacoesRouter = express.Router();

cotacoesRouter.get("/:moedas", async (req, res) => {
    try {
        const { moedas } = req.params;

        // Validação das moedas
        const formatoValido = /^[A-Z]{3}-[A-Z]{3}(,[A-Z]{3}-[A-Z]{3})*$/;

        if (!formatoValido.test(moedas)) {
            return res.status(400).json({
                erro: "Formato de moedas inválido."
            });
        }

        const resposta = await axios.get(
            `https://economia.awesomeapi.com.br/json/last/${moedas}`,
            {
                headers: {
                    "x-api-key": process.env.AWESOME_API_KEY
                }
            }
        );

        res.json(resposta.data);

    } catch (error) {
        console.error("Erro ao buscar cotações:", error.message);

        res.status(500).json({
            erro: "Não foi possível consultar as cotações."
        });
    }
});

export default cotacoesRouter;