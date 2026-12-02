    import { Router } from "express";

    const router = Router();
    router.get("/cotacoes", async (req, res) => {
    try {

        const respostaExterna = await fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL");
        const dados = await respostaExterna.json();

        res.status(200).json({
        sucesso: true,
        mensagem: "Dados obtidos com sucesso da API externa!",
        cotacoes: {
            dolar: {
            moeda: dados.USDBRL.name,
            valorAtual: dados.USDBRL.bid,
            ultimaAtualizacao: dados.USDBRL.create_date
            },
            euro: {
            moeda: dados.EURBRL.name,
            valorAtual: dados.EURBRL.bid,
            ultimaAtualizacao: dados.EURBRL.create_date
            }
        }
        });

    } catch (erro) {
        console.error("Erro ao consumir a API externa:", erro);
        res.status(500).json({ 
        sucesso: false, 
        mensagem: "Erro interno ao tentar consultar a API externa." 
        });
    }
    });

    export default router;