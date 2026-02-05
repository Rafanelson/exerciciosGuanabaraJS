
function calcular() {

    let num1 = prompt('Digite um número')
    
    let num2 = prompt('Digite um número')

    let soma = Number(num1) + Number(num2)

    document.querySelector("p#resultado").innerHTML = `<p> A soma de <mark>${num1}</mark> e <mark>${num2}</mark> é: <strong>${soma}</strong> </p>`


}