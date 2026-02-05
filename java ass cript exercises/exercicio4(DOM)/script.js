
function calcular() {

    let nome = prompt('Qual é o seu nome?') 

    document.querySelector("p#resultado").innerHTML = 'Olá '  +  nome + ' é um prazer te conhecer!' // ('p#resultado') forma de selecionar a tag com a ID (se precisar pesquisar como selecionar tag com class, etc, formas de selecionar o dom html)
}


   