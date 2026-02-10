const botao = document.querySelector(".girar");
const cara = document.querySelector(".resultado1");
const coroa = document.querySelector(".resultado2");
const previa = document.querySelector(".prévia");

botao.addEventListener("click", function() {

let numero = Math.random();
if (numero < 0.5) {
    cara.style.display = "block";
    coroa.style.display = "none";
    previa.style.display = "none";
} else {
    cara.style.display = "none";
    coroa.style.display = "block";
    previa.style.display = "none";
}

});

// na função acima, vemos como o math.random gera um numero salvando na let numero, e com esse numero, se ele for menor que 0,5 , ele deixa disponivel
// para vizualização somente a "cara", e se for maior, no caso, o caso else, ele deixa disponivel somente a "coroa".