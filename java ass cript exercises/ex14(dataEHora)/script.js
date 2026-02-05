
function calcular() {

    let res = document.querySelector("p#resultado")
    
    let horario = new Date()

        res.innerHTML = `<p>são: <mark>${horario}</mark>!</p>`
    
}

