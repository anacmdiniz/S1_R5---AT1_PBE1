const express = require('express');
const { getSystemErrorMessage } = require('util');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/mensagem', (req, res) => {
    try {
        const {mensagem:{nome, idade, time}} = req.body;
        console.log(nome, idade, time);
        res.status(201).json({message:`Olá ${nome}, você tem ${idade} anos e torce para o ${time}!`}); //retorna o nome, idade e time, determinados no json
    } catch (error) {
        console.error(`Erro:`, error);
        res.status(500).json({errorMessage: error});//para erros
        
    }
})
app.listen(PORT,() =>{
    console.log(`Servidor rodando em localhost:${PORT}`);

})
