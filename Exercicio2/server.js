const express = require("express"); 
const app = express();  // Funcuinalidades do express dentro da constante app
const PORT = 8081; 

app.use(express.json());

app.post('/soma', (req, res) => {
    try {
        const {soma} = req.body
        if(soma.numUm && soma.numDois && soma.numTres <= 0){ //Filtro para os números da soma
            res.status(500).json({message:"Digite um número válido"});
        }else{
        console.log(soma);
        const result = soma.numUm + soma.numDois+ soma.numTres //result será a soma dos 3 números
        res.status(201).json({message:`A soma dos números ${soma.numUm}, ${soma.numDois}, ${soma.numTres} é igual a  ${result}`})
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({error});
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
}) 