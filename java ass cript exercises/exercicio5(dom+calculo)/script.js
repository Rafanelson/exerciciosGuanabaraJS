
function calcular() {

    let num = prompt('Digite um número') 

    let metade = Number(num) / 2

    let dobro = Number(num) * 2

    document.querySelector("p#resultado").innerHTML = 'A metade de ' + num + ' é: ' + metade + ' O dobro de ' + num + ' é: ' + dobro


}