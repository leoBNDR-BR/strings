//🔹 1. Obter o tamanho da string
let texto = "JavaScript";
console.log(texto.length); 
// Saída: 10

//🔹 2. Converter para maiúsculas e minúsculas
let nome = "leonardo";
console.log(nome.toUpperCase()); // "LEONARDO"
console.log(nome.toLowerCase()); // "leonardo"

//🔹 3. Acessar caracteres por posição
let palavra = "ChatGPT";
console.log(palavra[0]); // "C"
console.log(palavra.charAt(4)); // "G"

//🔹 4. Encontrar posição de substring
let frase = "Eu gosto de programar em JavaScript";
console.log(frase.indexOf("programar")); // 10
console.log(frase.includes("Python"));   // false

//🔹 5. Cortar partes de uma string
let linguagem = "JavaScript";
console.log(linguagem.slice(0, 4));   // "Java"
console.log(linguagem.substring(4));  // "Script"

//🔹 6. Substituir texto
let saudacao = "Olá, Mundo!";
console.log(saudacao.replace("Mundo", "Leonardo")); 
// "Olá, Leonardo!"

//🔹 7. Dividir string em array
let lista = "maçã, banana, laranja";
let frutas = lista.split(", ");
console.log(frutas); 
// ["maçã", "banana", "laranja"]

//🔹 8. Remover espaços extras
let mensagem = "   Olá, JavaScript!   ";
console.log(mensagem.trim());  
// "Olá, JavaScript!"

//🔹 9. Repetir string
let risada = "ha";
console.log(risada.repeat(3)); 
// "hahaha"

//🔹 10. Template literals (interpolação)
let linguagem2 = "JavaScript";
let ano = 2025;
console.log(`Estamos aprendendo ${linguagem2} em ${ano}!`);
// "Estamos aprendendo JavaScript em 2025!"

//Exercicio Prático:
// 1. Contar caracteres

function contarCaracteres(str) {
    return str.length;
}

console.log(contarCaracteres("Hello, World!")); // 13



// 2. Primeira letra maiúscula

function primeiraLetraMaiuscula(str) {
    if (str.length === 0) return str;
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

console.log(primeiraLetraMaiuscula("jaVAscript")); // "Javascript"

//3. Verificar se contém uma palavra






// extra. Verificar palíndromo
function verificarPalindromo(str) {
    let textoLimpo = str.replace(/[^A-Za-z0-9]/g, '').toLowerCase();
    let reverso = textoLimpo.split('').reverse().join('');
    return textoLimpo === reverso;
}

console.log(verificarPalindromo("A man, a plan, a canal: Panama")); // true





let frase = "o nick é js" 

function verificação(frase){
    if(frase.includes("js")){
        console.log ("tem js")
    }else{
        console.log("nao tem js")
    }

}
verificação(frase)