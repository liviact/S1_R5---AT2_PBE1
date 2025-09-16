const express = require('express');
const fs = require("fs")
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/usuarios', (req, res) => {
    try {
        const { nome, senha, email } = req.body;
        console.log(nome, senha, email);
        if (!senha || senha.length < 4 || !nome || nome.length < 3 || !email || !email.includes("@")) {
            return res.status(400).send("Os dados enviados são inválidos ou pagina inexistente!")
        }

        let usuarios = [];
        let usuario = { nome, senha, email };

        if (!fs.existsSync("usuarios.json")) {
            usuarios.push(usuario);
            fs.writeFileSync("usuarios.json", JSON.stringify(usuarios), "utf8");
        } else {
            usuarios = JSON.parse(fs.readFileSync("usuarios.json"));
            usuarios.push(usuario);
            fs.writeFileSync("usuarios.json", JSON.stringify(usuarios), "utf8");
        }

        res.status(201).json({ message: 'usuário criado com sucesso' });

    } catch (error) {
        console.error(`erro:`, error)
        res.status(500).json({ errorMessage: error });
    }

});


app.listen(PORT, () => {
    console.log(`servidor rodando em localhost:${PORT}`);
});