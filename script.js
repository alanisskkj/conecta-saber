console.log("=======================================");
console.log("Exercícios de Fixação 📁");


console.log("Sistema Conecta Saber Iniciado!");
const nomeBiblioteca = "Conecta Saber";
//Se a Const tentar ser alterada, irá dar erro, já que é um valor constante que não pode ser alterado, diferente do let. 

let totalLivros = 150;
console.log(`Total de Livro: ${totalLivros}`);
aumentoLivros = totalLivros + 5;
console.log(`Novo Total: ${aumentoLivros}`);


console.log("=======================================");
console.log("Exercícios de Fixação 2 📁");

let codigoDigitado = "10";
let codigoOriginal = 10;

console.log(10 == "10") //true
console.log(10 === "10") //false

// == : apenas valores são comparados, ou seja, os dois serão a mesma coisa 

// === : compara valores E tipos de dados, nesse caso, as variaveis serão diferentes uma da outra, já que um é string e o outro é número


console.log("=======================================");
console.log("Exercícios de Fixação 3 📁");

let temperatura = 23;
let statusAr = temperatura > 25 ? "Ligar Ar-condicionado" : "Manter Desligado";
console.log(statusAr);


console.log("=======================================");
console.log("Exercício Cumulativo 📁");

const livro = {
    titulo: "Hamlet",
    categoria: "Tragédia",
    estoque: 5,
    isDisponivel: true
};

let nomeUsuario = "Carlos";
let idadeUsuario = 18;
let temMultaPendente = false;
let quantidadeLivrosPossuidos = 2;

const podeAlugar = 
    livro.isDisponivel && 
    !temMultaPendente && 
    (livro.categoria.trim() === "Tragédia" ? idadeUsuario >= 18 : true) &&
    quantidadeLivrosPossuidos <= 3;

const diasAtraso = 7;
const valorDaMulta = diasAtraso * 2.50;

console.log(`--- EMPRÉSTIMO DO USUÁRIO ---
Usuário: ${nomeUsuario}
Idade: ${idadeUsuario}
Livro: ${livro.titulo} (Categoria: ${livro.categoria})
Status do Empréstimo: ${podeAlugar ? "APROVADO ✅" : "NEGADO ❌"}
Multa por atraso anterior: R$ ${valorDaMulta.toFixed(2)}
-------------------------------`);

