const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/soma', (req, res) => {
    try {
        const numeros = req.body.numeros;

        const soma = numeros.reduce((acumulador, valorAtual) => {
          
            if (typeof valorAtual === "number" && !isNaN(valorAtual)) {
                return acumulador + valorAtual;

            }
            return acumulador;
        }, 0);


        res.status(201).json({ message: `Olá, A soma dos numeros é ${soma}.` });

    } catch (error) {
        console.error(`erro:`, error)
        res.status(500).json({ errorMessage: error.message });
    }

});


app.listen(PORT, () => {
    console.log(`servidor rodando em localhost:${PORT}`);
});