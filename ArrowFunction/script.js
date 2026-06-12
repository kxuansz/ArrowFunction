// ======================================
// 1. HTML GENERATOR
// ======================================

console.log("=== HTML GENERATOR ===");

const links = [
    { texto: "Google", url: "https://google.com" },
    { texto: "YouTube", url: "https://youtube.com" },
    { texto: "GitHub", url: "https://github.com" }
];

const htmlLinks = links.map(
    ({ texto, url }) => `<a href="${url}">${texto}</a>`
);

console.log(htmlLinks);

// ======================================
// 2. MERGE DE DADOS
// ======================================

console.log("\n=== MERGE DE DADOS ===");

const ids = [1, 2, 3];
const nomes = ["João", "Maria", "Pedro"];

const usuarios = ids.map((id, indice) => ({
    id,
    nome: nomes[indice]
}));

console.log(usuarios);

// ======================================
// 3. DESESTRUTURAÇÃO DINÂMICA
// ======================================

console.log("\n=== DESESTRUTURAÇÃO DINÂMICA ===");

const pessoa = {
    nome: "Kauan",
    idade: 20,
    cidade: "São Paulo"
};

const chave = "idade";

const { [chave]: valor } = pessoa;

console.log(valor);

// ======================================
// 4. SISTEMA DE NOTAS
// ======================================

console.log("\n=== SISTEMA DE NOTAS ===");

const alunos = [
    {
        nome: "Carlos",
        notas: [8, 9, 10]
    },
    {
        nome: "Ana",
        notas: [7, 6, 8]
    }
];

const medias = alunos.map(({ nome, notas }) => {

    const soma = notas.reduce(
        (total, nota) => total + nota,
        0
    );

    return {
        nome,
        media: soma / notas.length
    };
});

console.log(medias);

// ======================================
// 5. REFATORAÇÃO DE OBJETO
// ======================================

console.log("\n=== REFATORAÇÃO DE OBJETO ===");

const configuracao = {
    tema: "dark",
    idioma: "pt-BR",
    senha: "123456",
    token: "abc123",
    notificacoes: true
};

const { senha, token, ...configPublica } = configuracao;

console.log(configPublica);

// ======================================
// 6. CALCULADORA DE ESTOQUE
// ======================================

console.log("\n=== CALCULADORA DE ESTOQUE ===");

const estoque = [
    {
        produto: "Mouse",
        preco: 50,
        quantidade: 3
    },
    {
        produto: "Teclado",
        preco: 100,
        quantidade: 2
    }
];

const estoqueAtualizado = estoque.map(item => ({
    ...item,
    totalItem: item.preco * item.quantidade
}));

console.log(estoqueAtualizado);

// ======================================
// 7. DESESTRUTURAÇÃO COM ALIAS
// ======================================

console.log("\n=== ALIAS NO MAP ===");

const funcionarios = [
    {
        nome: "João",
        salario: 3000
    },
    {
        nome: "Maria",
        salario: 4500
    }
];

const resumo = funcionarios.map(
    ({ nome: funcionarioNome, salario: salarioAtual }) => ({
        funcionarioNome,
        salarioAtual
    })
);

console.log(resumo);

// ======================================
// 8. INVERSÃO DE MATRIZ
// ======================================

console.log("\n=== PRIMEIRA COLUNA ===");

const matriz = [
    [1, 2],
    [3, 4],
    [5, 6]
];

const primeiraColuna = matriz.map(
    linha => linha[0]
);

console.log(primeiraColuna);

// ======================================
// 9. DADOS INCOMPLETOS
// ======================================

console.log("\n=== DADOS INCOMPLETOS ===");

const usuariosSistema = [
    {
        nome: "Pedro",
        telefone: "99999-9999"
    },
    {
        nome: "Lucas"
    },
    {
        nome: "Fernanda",
        telefone: "88888-8888"
    }
];

const usuariosTratados = usuariosSistema.map(
    ({ nome, telefone = "Não informado" }) => ({
        nome,
        telefone
    })
);

console.log(usuariosTratados);

// ======================================
// 10. AGREGADOR DE CLASSES
// ======================================

console.log("\n=== RELATÓRIO ===");

class Usuario {
    constructor(nome, email, idade, cidade) {
        this.nome = nome;
        this.email = email;
        this.idade = idade;
        this.cidade = cidade;
    }
}

class Relatorio {

    gerar(usuarios) {

        return usuarios.map(
            ({
                nome,
                email,
                idade,
                cidade
            }) => {

                return `Nome: ${nome} | Email: ${email} | Idade: ${idade} | Cidade: ${cidade}`;
            }
        );

    }
}

const usuariosRelatorio = [
    new Usuario(
        "Kauan",
        "kauan@gmail.com",
        20,
        "Ferraz"
    ),
    new Usuario(
        "Maria",
        "maria@gmail.com",
        25,
        "São Paulo"
    )
];

const relatorio = new Relatorio();

console.log(
    relatorio.gerar(usuariosRelatorio)
);