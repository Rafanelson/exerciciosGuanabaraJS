let contadorValor = 0;

  document.getElementById('contador').addEventListener('click', function(){

  contadorValor++

  document.getElementById('resultado')

  let textoContador = document.createElement('p');

  textoContador.innerText = 'você clicou ' + contadorValor + ' vezes ';

  resultado.appendChild(textoContador)

  
})

document.getElementById('zerador').addEventListener('click', function(){

  contadorValor = 0;

  resultado.innerHTML = 'contador zerado!';
})


//problema: zerador não está reiniciando a contagem de cliques;

//solução: contadorValor = 0;

