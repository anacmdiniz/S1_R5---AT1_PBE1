const express = require('express');
const { getSystemErrorMessage } = require('util');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/soma', (req, res) => {
    try {
        const { soma: { numUm, numDois, numTres } } = req.body;
        console.log(numUm, numDois, numTres);

        if (numUm == undefined || numUm == "" || isNaN(numUm) || numDois == undefined || numDois == "" || isNaN(numDois) || numTres == undefined || numTres == "" || isNaN(numTres)) {//verifica se os dados foram corretamente prrenchidos e se são ou não números
            return res.status(400).send(`Campos obrigatórios não preenchidos!`);//retorna status 400
        }

        const soma = numUm + numDois + numTres; //soma dos números


        res.status(201).json({message:`O resultado da soma é ${soma}`}); //retorna a soma dos três números

    } catch (error) {

        console.error(`Erro:`, error);
        res.status(500).json({ errorMessage: error });//status 500 para erros

    }
})
app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);

})
