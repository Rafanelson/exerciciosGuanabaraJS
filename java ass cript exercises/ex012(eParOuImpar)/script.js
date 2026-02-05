
function calcular() {

    let numero = prompt('Digite um número')


  
    let res = document.querySelector("p#resultado")

    if (numero % 2 === 0) {
        res.innerHTML = `<p>o Número <mark>${numero}</mark> é par!</p>`
    }
    else if (numero % 2 != 0) { // "!= simboliza que é diferente 
        res.innerHTML = `<p>o Número <mark>${numero}</mark> é impar!</p>` // += para adicionar 
    } 

}

