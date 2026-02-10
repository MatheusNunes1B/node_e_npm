const http = require('http'); // Importa o módulo nativo "http"
const colors = require('colors'); // Importa o módulo colors
const fs = require('fs'); // Importa o módilo File System para ler
const path = require('path'); // Importa módulo para "caminhos" e (rotas e caminhos)

// Simular dados de um banco de dados
const Gerenciador_de_Senhas = [
    { id: 1, usuario: "Fulano", senha: "aF4#dff_fdDR" },
    { id: 2, usuario: "Ciclano", senha: "GV_fbn$dfsdJ" },
    { id: 3, usuario: "Kevin", senha: "G.g_r$b#t" }
];

// Criar o servidor
// Funçãocall back que recebe a requisição (req) e a resposta (res)
// req (Request): insformações sobre pedido do usuário
// res (Response): objeto para enviar a resposta de volta ao usuário
const server = http.createServer((req, res) => {
    // log para ver queal URL está sendo acessada no terminal
    console.log(`Requisição recebida: ${req.url}`.green);

    // Roteamento simples (caminho da URL)
    if (req.url === '/') {
        // Lê o arquivo 'index.html' que está na pasta public
        const filePath = path.join(__dirname, 'public', 'index.html');

        fs.readFile(filePath, (err, content) => {
            if (err) {
                res.writeHead(500);
                res.end('Erro do servidor');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end(content);
            }
        });
        // Rota da API retorna a tabela em formato JSON
        // localhost:300/api/dados que pode ser consumida no front-ent
    } else if (req.url === '/api/Gerenciador_de_Senhas') {
        res.writeHead(200, { 'Content-Type': 'aplication/json; charset=utf-8' });
        res.end(JSON.stringify(Gerenciador_de_Senhas));
        
    } else {
        //lê o arquivo '404.html que está na pasta public
        const path404 = path.join(__dirname, 'public', '404.html');
        fs.readFile(path404, (err, content) => {
            if (err) {
                res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end('Página não encontrada (404)');
            } else {
                //res.writeHead (404, {'Content-Type': 'text/plain; charset=utf-8'});
                res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end(content);
            }});
    }
});
// Configurar a porta do servidor
const PORT = 3000;

// Iniciar o servidor usar o listem para ouvir a porta 
server.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`.blue.bold);
});
