//fucionamento botão calcular

const botaoCalcular = document.getElementById('botao')

botaoCalcular.addEventListener('click', function () {
    melhorPreco()
})


//calcular melhor preço

function melhorPreco() {

    let  valorAlcool = parseFloat (document.getElementById('alcool').value)
    let valorGasolina = parseFloat (document.getElementById('gasolina').value)
    const resultadoContas = document.getElementById('resultado')

  if ( !isNaN(valorAlcool)) {
    if(!isNaN(valorGasolina)){

        let resultado = valorAlcool/valorGasolina
        if(resultado <= 0.7 ){
            resultadoContas.textContent = 'É mais vantajoso usar Álcool'
        } else{
            resultadoContas.textContent = 'É mais vantajoso usar Gasolina'
        }

    } else{
        alert('Preencha um número válido para a Gasolina')
    }
    
  } else {
    alert('Preencha um número válido para o Álcool ')
  }
}