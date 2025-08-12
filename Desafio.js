
let valores = [30, 30];
let forca = parseInt(valores[0]);
let inteligencia = parseInt(valores[1]);

// Definindo as classificações como strings
let Aprendiz = "Aprendiz";
let Guerreiro = "Guerreiro";
let Mago = "Mago";
let Arquimago = "Arquimago";

let classificacao = "";

// TODO: Crie condições if/else para validação da classificação do personagem:
if (forca < 20 && inteligencia < 15) {
    classificacao = Aprendiz;
} else if (forca >= 20 && inteligencia < 15) {
    classificacao = Guerreiro;
} else if (forca < 20 && inteligencia >= 15) {
    classificacao = Mago;
} else {
    classificacao = Arquimago;
}

console.log(classificacao);