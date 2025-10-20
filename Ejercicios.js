/*Ejercicio 1: Verificar si un número es positivo, negativo o cero
Escribe una función llamada verificarNumero que reciba un número como argumento y devuelva si el número es positivo, negativo, o cero.*/

function verificarNumero(nro) {
    
  let mensaje;

  if (nro > 0) {
    mensaje = 'es positivo';
  } else {
    if (nro < 0) {
      mensaje = 'es negativo';
    } else {
      mensaje = 'El número es cero';
    }
  }
  return mensaje;
}
console.log(verificarNumero(-0));

/*Ejercicio 2: Edad legal para votar
Escribe una función llamada puedeVotar que reciba la edad de una persona y devuelva si una persona tiene 18 años o más y devuelva "Puede votar" o "No puede votar".
*/
function puedeVotar(edad) {

  let mensaje;

  if (edad >= 18) {
    mensaje = 'Puede votar';
  } else {
      mensaje = 'No puede votar';
  }
  return mensaje;
}
console.log(puedeVotar(18));

/*Ejercicio 3: Mayor de dos números Escribe una función llamada mayorDeDos que reciba dos números y devuelva el mayor de los dos. Si son iguales, devuelve un mensaje indicando que son iguales.*/

function mayordeDos(nro1, nro2) {

  let mensaje;

  if (nro1 > nro2 ) {
    mensaje = 'el ' +nro1+ 'Es mayor';
  } else {
        if (nro2 > nro1 ) {
        mensaje = 'el ' +nro2+ 'Es mayor';
        } else {
       mensaje = 'son iguales';
        }
  }
  return mensaje;
}
console.log(mayordeDos(10,10));

/*Ejercicio 4: Determinar si un número es divisible por 5

Escribe una función llamada esDivisiblePorCinco que reciba un número y devuelva true si el número es divisible por 5 o false si no lo es.**/

function esDivisiblePorCinco(nro) {

  let mensaje;

  if (nro % 5 == 0) {
    mensaje = true;
  } else {
      mensaje = false;
  }
  return mensaje;
}
console.log(esDivisiblePorCinco(5));


/*Ejercicio 5: Clasificar nota de examen

Escribe una función llamada clasificarNota que reciba una nota entre 0 y 100 y devuelva una clasificación:

    Nota >= 90: "Excelente"
    Nota >= 70 y < 90: "Buena"
    Nota >= 50 y < 70: "Regular"
    Nota < 50: "Insuficiente"
*/

function clasificarNota(nota) {

  let mensaje;

  if (nota >=90) {
      mensaje = 'Excelente';
  } else {
        if (nota >= 70 && nota< 90 ){
            mensaje = 'Buena';
        } else {
            if(nota >= 50 && nota < 70){
                mensaje = 'Regular';
            } else{
                if(nota < 50){
                    mensaje = 'Insuficiente';
                }
            }
        }
  }
  return mensaje;
}
console.log(clasificarNota(30));