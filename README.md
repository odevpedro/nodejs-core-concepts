# O Que é o Node.js?

— É um ambiente que permite a execução de código JavaScript fora do navegador

— Antes dele, só conseguíamos executar código JavaScript dentro de um navegador

— Basicamente: O Node.js é um ambiente que permite executarmos código JavaScript em um computador

— O Node.js consegue executar várias operações ao mesmo tempo usando o seu único núcleo

— Em linguagens como Java e C#, um núcleo é criado para cada requisição


## o que são engines?
Engines ou motores são o que permite a execução do código javascript fora do navegador.
Basicamente todo navegador possui um motor JavaScript (JavaScript Engine) então 
esse motor converte o código JavaScript em código de máquina e o executa (compilação).

## V8 Engine

O motor mais popular atualmente é o V8, que é usado pelo Google Chrome
Ele também é usado pelo Node.js
Curiosidade: O Firefox usa a SpiderMonkey Engine e o Safari a JavaScriptCore Engine


## Quais são as diferenças entre as engines?

Todas as engines mais populares executam o código da mesma forma, pois elas seguem o ECMAScript. O ECMAScript é como se fosse um contrato que todas elas seguem
SpiderMonkey (Firefox), JavaScriptCore (Safari), V8 (Chrome & Node.js)
Entretanto, cada uma possui particularidades que podem afetar o desempenho e uso de memória
A V8, por exemplo, possui Just-In-Time compilation, o que a torna a engine mais rápida de todas


## Particularidades do Node

Possibilidade de criar servidores HTTP (APIs)
Possibilidade de manipular arquivos do sistema operacional (criar, editar, deletar)

Como o Node.js Funciona?

Possui apenas um **núcleo** para realizar operações (single threaded)
Suporta várias operações **simultâneas** (non-blocking)

<img width="3401" height="1919" alt="image" src="https://github.com/user-attachments/assets/06ac5c2e-e3e3-4616-b744-11fdb224de13" />

## Vantagens & Desvantagens

**Vantagens:**
Baixo uso de memória, pois contém apenas um núcleo
Alta performance (V8 Engine)
Escalabilidade, pois consegue lidar com várias requisições ao mesmo tempo
Grande ecossistema, comunidade e presença no mercado

**Desvantagens:**
Não é ideal para operações que exigem alto uso de CPU
Operações matemáticas, processamento de imagem, criptografia, machine learning...


## Módulos

Módulos são blocos de código que podemos reutilizar em diferentes partes da nossa aplicação
Podemos exportá-los, importá-los e também publicá-los para que outras pessoas possam utilizá-los
Módulos Nativos:

O Node.js vem com alguns módulos pré-instalados:

**Módulo FS**: manipula arquivos (cria, edita, deleta)
**Módulo HTTP**: cria um servidor web
**Módulo PATH**: nos ajuda a lidar com diretórios e pastas


### Core Modules

Módulos internos ao Node.js. Os principais core modules são:

- `url`
  - Serve para decompor uma URL que passamos para o método `parser`.
  - Componentes retornados: `host`, `path`, `search`, `query`.
  - Mudamos a lógica da nossa aplicação a partir desses retornos.
  - O parse seria buscar dentro da URL.

- `http`
  - Nos permite criar um servidor HTTP, recebe uma requisição e devolve um HTML como resposta.
  - Métodos: `createServer` - inicializa o servidor, `listen` para determinar a porta.
  - StatusCode.

- `fs`
- `path`

Importante conhecê-los para conciliar com módulos de terceiros.



### Módulos Externos

Podem ser instalados via NPM.

- Para inicializar o gerenciador no projeto, use: `npm init`.
- São salvos no `node_modules`.
- Fazemos a instalação desses módulos através do comando `npm install`.

— O NPM é um repositório global que contém módulos feitos pela comunidade
— Esses módulos, quando instalados, são armazenados na pasta node_modules
— Todos os módulos instalados são especificados no arquivo package.json
— Para cria-lo, usamos o comando npm init
— Ele é como se fosse o contrato do nosso projeto Node.js
— Também nos referimos aos módulos como dependências e bibliotecas.

## Tipos de Dependências

**Dependências de Produção:**
São necessárias para a nossa aplicação rodar em produção, ou seja, ser usada pelos usuários finais
Exemplo: React & Express

**Dependências de Desenvolvimento:**
São necessárias apenas durante o processo de desenvolvimento
Exemplo: ESLint, Prettier & Nodemon

**Dependências Globais:**
São instaladas globalmente no nosso sistema e podem ser usadas em qualquer projeto
Exemplo: Nodemon & TypeScript

Exemplo: Primeiro criamos um projeto simples.

```bash
mkdir api-produtos
cd api-produtos
npm init -y

```

Dependência de produção:

```bash
npm install express cors
```

*Express → servidor | Cors → liberar acesso via navegador*

Como fica no package.json:

```json
"dependencies": {
  "cors": "^2.8.5",
  "express": "^4.18.2"
}

```

Dependências de Desenvolvimento (devDependencies)

Servem apenas para te ajudar **durante o desenvolvimento**, mas **não são usadas no servidor final**.

```bash
npm install --save-dev nodemon eslint
```

*Nodemon→ Reiniciar servidor automaticamente | ESlint→ linting do código*

Como fica no package.json:

```json
"devDependencies": {
  "eslint": "^8.56.0",
  "nodemon": "^3.0.3"
}
```

Dependências Globais (instaladas para o sistema inteiro)

Essas dependências podem ser usadas **em qualquer projeto do seu computador**.

Util para dependências que serão usadas em diversos projetos como o typescript e nodemon:

```bash
npm install -g typescript
npm install -g nodemon
```

Exemplo prático utilizando dessas dependências:

```jsx
// Dependências de PRODUÇÃO
const express = require("express");
const cors = require("cors");

const app = express();

// Ativando middlewares
app.use(cors());
app.use(express.json());

// Rota simples
app.get("/", (req, res) => {
  res.json({
    message: "API rodando com dependências organizadas!",
    detalhes: {
      producao: ["express", "cors"],
      desenvolvimento: ["nodemon", "eslint"],
      globais: ["typescript", "nodemon -g"]
    }
  });
});

// Subindo servidor
app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});

```




Mapa mental dos estudos feitos até o presente momento
[https://whimsical.com/git-R1qE3VeAtc7PQXKS42kR1t](https://whimsical.com/node-js-UmSbjxgy7QpUDFD74WVenS)https://whimsical.com/node-js-UmSbjxgy7QpUDFD74WVenS

## Reinstalar dependências dos exemplos

Em cada pasta com `package-lock.json`, rode `npm ci` antes de iniciar o exemplo.
Por exemplo, a partir da raiz, execute `npm ci --prefix abstracao_input`.
