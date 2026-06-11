// Cria uma variável chamada numeroSorteado.
// Ela irá armazenar o número que o jogador precisa descobrir.
let numeroSorteado = Math.floor(Math.random() * 100) + 1;
// Math.random()
// Gera um número decimal aleatório entre 0 e 1.
// Exemplos:
// 0.15
// 0.78
// 0.99

// Math.random() * 10
// Multiplica o valor por 10.
// Agora o resultado fica entre 0 e 9.999...

// Math.floor(...)
// Remove as casas decimais.
// Exemplos:
// 4.8 vira 4
// 7.2 vira 7

// + 1
// Adiciona 1 ao resultado.
// Assim o número final fica entre 1 e 100.

// Exemplos possíveis:
// 1
// 2
// 3
// ...
// 100

// Criação da função verificarPalpite.
// Uma função é um bloco de código que só executa quando é chamado.
// Neste caso, ela será chamada quando o usuário clicar no botão.
function verificarPalpite() {
    let palpite = Number(document.getElementById("palpite").value);
    // Procura o elemento HTML que possui o id "palpite".
    // Esse elemento é o campo onde o usuário digita seu número.
    // .value pega o valor que o usuário digitou.
     // Exemplo:
    // Se o usuário digitou 7,
    // o valor retornado será "7".

    // Number(...) converte o valor para um número, pois por padrão ele é uma string.
    // Converte o texto digitado em número.
    // Isso é importante porque o input sempre retorna texto.
    // Sem essa conversão:
    // "7" seria texto
    // 7 seria número
    // e comparações podem falhar.
 // Obtém o link digitado
    
    let resultado = document.getElementById("resultado");
    // Procura o elemento HTML com id "resultado".
    // Esse elemento será usado para exibir mensagens ao jogador.

    


    if (palpite === numeroSorteado) {
        resultado.innerHTML = `
            Parabéns! Você acertou!<br>
            Cupom de desconto: DESCONTO15
        `;

        // innerHTML permite inserir texto e também tags HTML.
        confetti(
            { 
                particleCount: 3, //Define a quantidade de partículas (confetes) que serão lançadas.
                spread: 360, // Espalhe os confetes em uma abertura de 180°.
        
            }
        );
    } else if (palpite < numeroSorteado) {

        resultado.innerHTML =
            "Tente um número MAIOR.";

    } else {

        resultado.innerHTML =
            "Tente um número MENOR.";

    }
}
function validarEmail() {

    let email =
        document.getElementById("email").value;

    let resultadoEmail =
        document.getElementById("resultadoEmail");

    let regex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (regex.test(email)) {

        resultadoEmail.innerHTML =
            "E-mail válido.";

    } else {

        resultadoEmail.innerHTML =
            "E-mail inválido.";

    }

}