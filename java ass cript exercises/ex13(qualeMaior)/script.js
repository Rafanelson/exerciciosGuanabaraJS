
function calcular() {

    let numero1 = prompt('Digite um número')

    let numero2 = prompt('Digite outro número')

    let res = document.querySelector("p#resultado")

    if (numero1 > numero2) {
        res.innerHTML = `<p>Pelos meus cálculos, o número <mark>${numero1}</mark> é maior que <mark>${numero2}</mark>!</p>`
    }
    else  {
        res.innerHTML = `<p>oPelos meus cálculos, o número <mark>${numero2}</mark> é maior que <mark>${numero1}</mark>!</p>` // += para adicionar 
    } 

}

