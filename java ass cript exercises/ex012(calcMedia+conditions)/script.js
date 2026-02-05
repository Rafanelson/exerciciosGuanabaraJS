
function calcular() {

    let aluno = prompt('Digite o nome do aluno')
    
    let nota1 = prompt('digite a primeira nota')

    let nota2 = prompt('digite a segunda nota')

    let media = Number(nota1) + Number(nota2) 

    let mediaFinal = media/2

    let res = document.querySelector("p#resultado")

    res.innerHTML = 
    `<p> Calculando a média final do aluno <mark>${aluno}</mark> </p>
    <p> A primeira nota de ${aluno} é <mark>${nota1}</mark> e a segunda é <mark>${nota2}</mark></p>
    <p> A média final de <mark>${aluno}</mark> é <strong>${mediaFinal}</strong></p>`
    if (mediaFinal >=  5) {
        res.innerHTML += `<p>parabéns!</p>`
    }
    else if (mediaFinal < 5) {
        res.innerHTML += `<p>estude mais!</p>` // += para adicionar 
    } 

}

