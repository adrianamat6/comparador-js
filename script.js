
let numero1 = Number(prompt('Introduce número 1'))
let numero2 = Number(prompt('Introduce número 2'))

    let nodoNumeroEscribir = document.querySelector( '.numero-escribir' );


if (numero1 > numero2){
    nodoNumeroEscribir.innerHTML = `<h1>El número 1 (${numero1}) es mayor que el número 2 (${numero2})</h1>`;

}else if(numero1 < numero2){
        nodoNumeroEscribir.innerHTML = `<h1>El número 1 (${numero1}) es menor que el número 2 (${numero2})</h1>`;

        
}else{
    nodoNumeroEscribir.innerHTML = `<h1>El número 1 (${numero1}) es igual que el número 2 (${numero2})</h1>`;

}
