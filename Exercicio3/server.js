const express = require("express"); 
const app = express();
const PORT = 8081; 

app.use(express.json());

app.post('/login', (req, res) => {
    try {
        const { usuario, senha } = req.body.login; // pega usuario e senha do body
        console.log(usuario, senha);
        if(!usuario || isNaN(senha)){
            res.status(400).json({ 
                error: `Verifique os dados digitados` 
            });
        }

        if (usuario.toLowerCase() === "ana" && Number(senha) === 1234) {
            res.status(200).json({ 
                message: "Login concluído, usuário e senha corretos" 
            });
        } else {
            res.status(401).json({ 
                error: `Usuário ou senha incorretos` 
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
