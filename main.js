
let str = prompt(` Inserisci una parola o una frase per verificare se è un palindromo`);

function Palindromo(str){
    
    // ho usato .toLowerCase() perchè inserendo le maiuscole mi dava sempre false anche se la parola/frase era palindroma, quindi ho fatto una ricerca e consigliavano di mettere questa funzione per convertire la frase tutta in minuscolo.
    let strPulita = str.replace(/\W/g, "").toLowerCase();

    let strReverse = strPulita.split('').reverse().join('');

    if( strPulita == strReverse ){
        return  true;
    } else {
        return  false;
    }

}




console.log(Palindromo(str));