const express = require("express"); 
const app = express();
const PORT = 8081; 

app.use(express.json());

app.post('/login', (req, res) => {
    try {
        const { usuario, senha } = req.body.login; // pega usuario e senha do body de login
        console.log(usuario, senha);
        if(!usuario || isNaN(senha)){ //Filtro para verificar se a senha será somente números e usuario não ser nulo
            res.status(400).json({ 
                error: `Verifique os dados digitados` //Caso seja, derá 400
            });
        }

        if (usuario.toLowerCase() === "ana" && Number(senha) === 1234) { //Irá comparar usurio recebido com o Usuario Esperado
            res.status(200).json({ 
                message: "Login concluído, usuário e senha corretos" //Caso seja, dará 200
            });
        } else {
            res.status(401).json({ 
                error: `Usuário ou senha incorretos` // Caso não seja, dará 401
            });
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro interno no servidor" });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
