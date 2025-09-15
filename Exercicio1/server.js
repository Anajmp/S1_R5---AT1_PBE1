const express = require("express"); 
const app = express();  // Funcuinalidades do express dentro da constante app
const PORT = 8081; 

app.use(express.json());

app.post('/mensagem', (req, res) => {
    try {
        const {novoUsuario} = req.body //Irá receber novoUsuario como body
        console.log(novoUsuario);
        res.status(201).json({message:`Olá, ${novoUsuario.nomeUsuario}! Você tem ${novoUsuario.idadeUsuario} anos e torce para o ${novoUsuario.timeFav}!`}) 
        //Colocará a mensagem com nome, idade e time favorito
    } catch (error) {
        console.error(error);
        res.status(500).json({error});
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
}) 