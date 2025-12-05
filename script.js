
//let numero1 = Number(prompt('Introduce número 1'))
//let numero2 = Number(prompt('Introduce número 2'))


//let numero1 = Number(input('Introduce número 1'));
//let numero2 = Number(prompt('Introduce número 2'));

function compara_numeros(){
    let numero1 = Number( document.querySelector('#cajaUno').value );
    let numero2 = Number( document.querySelector('#cajaDos').value );

    let nodoNumeroEscribir = document.querySelector( '#contenedor_main' );
    //console.log(numero1)
    //console.log(numero2)

    if (numero1 > numero2){
        nodoNumeroEscribir.innerHTML = `<h1>El número 1 (${numero1}) es mayor que el número 2 (${numero2})</h1>`;

    }else if(numero1 < numero2){
            nodoNumeroEscribir.innerHTML = `<h1>El número 1 (${numero1}) es menor que el número 2 (${numero2})</h1>`;

            
    }else{
        nodoNumeroEscribir.innerHTML = `<h1>El número 1 (${numero1}) es igual que el número 2 (${numero2})</h1>`;

    }


}