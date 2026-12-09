//
const botaoCalcular = document.getElementById("resultado-tempo");
const resultado = document.getElementById("resultado");

//
botaoCalcular.addEventListener('click', function() {
    //recebendo as datas
    const valorInicial = document.getElementById("data-inicial").value;
    const valorFinal = document.getElementById("data-final").value;

    //aviso de caixa sem responder
    if (!valorInicial || !valorFinal) {
        alert("Por favor, preencha todos os campos");
        return;
    }

    //convertendo para formato de data
    const dataInicial = new Date(valorInicial);
    const dataFinal = new Date(valorFinal);

    //calculo 
    const diferenca = dataFinal - dataInicial;

    // Sabemos que: 1 segundo = 1000ms | 1 minuto = 60s | 1 hora = 60min | 1 dia = 24h
    
    //total de minuto
    const minuto = Math.floor(diferenca / (1000 * 60));
    
    // PRIMEIRO FORMATO
    //total de hora
    const horas = Math.floor(minuto / 60);
    const minutosRestantes = minuto % 60;

    //SEGUNDO FORMATO
    const dias = Math.floor(horas / 24);
    const horasRestantes = horas % 24;

    resultado.innerHTML = `<h3> Formato em dias e horas: </h3>
                            <p>  ${dias} dia(s)     ${horasRestantes} hora(S)    </p>

                           <h3> Formato em horas e minutos: </h3>
                            <p>  ${horas} hora(s)    ${minutosRestantes} minutos(s) </p>`

})