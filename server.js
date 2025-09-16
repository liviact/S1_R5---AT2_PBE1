const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/alunos', (req, res) => {
    try {
        const nome = req.body.nome;
        const [...notas] = req.body.notas;
        console.log(notas);

        const soma = notas.reduce((acumulador, valorAtual) => {
            console.log(valorAtual)
            if (typeof valorAtual !== "number" || isNaN(valorAtual)) {
                throw new Error(`Valor inválido encontrado: ${valorAtual}`);
            }
            return acumulador + valorAtual;

        },0);

        const media = soma / notas.length;
        const situacao = media < 6 ? "Reprovado" : "Aprovado";

        res.status(201).json({ message: `Olá, ${nome}! A média das notas é ${media}. Sua situação é: ${situacao}` });

    } catch (error) {
        console.error(`erro:`, error)
        res.status(500).json({ errorMessage: error.message });
    }

});


app.listen(PORT, () => {
    console.log(`servidor rodando em localhost:${PORT}`);
});