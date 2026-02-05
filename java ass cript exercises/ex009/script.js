let contadorValor = 0;

document.getElementById('contador').addEventListener('click', function(){

  contadorValor++

  document.getElementById('resultado').innerText = contadorValor;

  
})

document.getElementById('zerador').addEventListener('click', function(){

  document.getElementById('resultado').innerText = contadorValor * 0;

})