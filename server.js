const express = require('express');
const { getSystemErrorMessage } = require('util');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/login', (req, res) => {
    try {
        const { login: { usuario, senha } } = req.body;
        console.log(usuario, senha);

        if(usuario != "anadiniz" || senha != 1234){//valida o usuário e senha digitados, se são compatíveis com as constantes
           return res.status(400).send(`Usuário ou Senha inválidos!`); //retorna o erro de digitação da senha ou usuário
        }

        res.status(201).json({message:`Login concluído com sucesso!`}); //retorna o sucesso do login

    } catch (error) {

        console.error(`Erro:`, error);
        res.status(500).json({ errorMessage: error });//status 500 para erros

    }
})
app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);

})
