const vendedores = require("./mockup.vendedores");

// Cadastrar vendedor
function cadastrar(matricula, nome, salario, comissao) {
    const novoVendedor = {
        matricula: matricula,
        nome: nome,
        salario: salario,
        comissao: comissao
    };

    vendedores.push(novoVendedor);

    return novoVendedor;
}

// Listar vendedores
function listar() {
    return vendedores;
}

// Buscar geral
function buscar(valor) {
    return vendedores.filter(vendedor =>
        Object.values(vendedor)
            .some(dado =>
                String(dado).toLowerCase().includes(String(valor).toLowerCase())
            )
    );
}

// Buscar por matrícula
function buscarPorMatricula(matricula) {
    return vendedores.find(vendedor =>
        vendedor.matricula === matricula
    );
}

// Buscar por nome
function buscarPorNome(nome) {
    return vendedores.filter(vendedor =>
        vendedor.nome.toLowerCase().includes(nome.toLowerCase())
    );
}

// Excluir por matrícula
function excluirPorMatricula(matricula) {
    const indice = vendedores.findIndex(vendedor =>
        vendedor.matricula === matricula
    );

    if (indice !== -1) {
        return vendedores.splice(indice, 1)[0];
    }

    return null;
}


// ==============================
// TESTES
// ==============================

console.log("===== LISTA INICIAL =====");
console.log(listar());

console.log("\n===== CADASTRAR VENDEDOR =====");
console.log(cadastrar(5, "Pedro Costa", 2600, 0.15));

console.log("\n===== LISTAR APÓS CADASTRO =====");
console.log(listar());

console.log("\n===== BUSCA GERAL: 'Carlos' =====");
console.log(buscar("Carlos"));

console.log("\n===== BUSCAR POR MATRÍCULA: 2 =====");
console.log(buscarPorMatricula(2));

console.log("\n===== BUSCAR POR NOME: 'Ana' =====");
console.log(buscarPorNome("Ana"));

console.log("\n===== EXCLUIR POR MATRÍCULA: 3 =====");
console.log(excluirPorMatricula(3));

console.log("\n===== LISTA APÓS EXCLUSÃO =====");
console.log(listar());


// Exportando as funções
module.exports = {
    cadastrar,
    listar,
    buscar,
    buscarPorMatricula,
    buscarPorNome,
    excluirPorMatricula
};