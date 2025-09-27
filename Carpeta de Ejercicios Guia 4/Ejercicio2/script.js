console.assert("Legolas" > "Gimi!");

console.clear();

console.dir(window);

const marvel = ['Spider Man', 'Iroman', 'Capitan America', 'Lobezno'];

console.group('Superheroes de Marvel');
marvel.forEach(superhero => console.log(superhero));

console.groupEnd();

/*Explicacion de Js */

var variable1;
let variable2;
const variable3 = 2;

var $jquery, _private;

var 50cent = 1, esto no vale = 1;

var variable = 2, VARIABLE = 2;

var camelCase = 2, snake_case=2;

var camelCase =2;
var snake_case=3;


var mVariable;
let mOtraVariable;

mVariable = 2;
mOtraVariable = 2;

var mVariable = 42;
let mOtraVariable = mVariable;

console.log(mVariable); //undefined
var mVariable = 2;
console.log(mVariable); //2

console.log(mOtraVariable); //Uncaught ReferenceError: mOtraVariable is not defined
let mOtraVariable = 2;
console.log(mOtraVariable);

const estoNoDaProblemas = 42;

const estoFallara; // Uncaught SyntaxError: Missing initializer in const declaration
const estoTambienFallara = 2;
estoTambienFallara = 3; // Uncaught TypeError: Assignment to constant variable.



// Como obtener el tipo de una variable: 
// typeof variable; 
// comprobar el tipo de una variable: variable instanceof Class;

// undefined
typeof undefined; 
typeof estaVariableQueNoHeInitializadoAun;

// object
typeof null; 
typeof { key: 2 };
typeof [15, 4]; 
typeof new Date();

// boolean
typeof true; 
typeof false; 
typeof new Boolean(true);

// string
typeof "hola";

// function
typeof function (){};

// number
typeof 1; 
typeof 1.3; 
typeof NaN; 
typeof Infinity;

// symbol
typeof Symbol(); 
typeof Symbol("mi simbolo");

// Los operadores de comparación también van de izquierda a derecha 
const mayorQue = 100 > 50; 
const menorQue = 50 < 100; 
const mayorOIgualQue = 100 >= 100; 
const menorOIgualQue = 100 <= 100; 
const igualOCasi = 100 == "100"; 
const igualYDeMismoTipo = 100 === 100; 
const noIgual = 100 !== "100";

// Mas ejemplos de esto: 
1 == '1' // verdadero 
1 === '1' // falso 
false == 0 // verdadero 
false === 0 // falso 
'' == 0 // verdadero 
'' === 0 // falso

/* Control de flujo if/else:
IF ...ELSE  
if (algo verdadero) { 
  ejecutaremos este código 
} else { 
  si lo anterior no era verdadero, se ejecutara este código 
}; 
*/

if (true) {  
    console.log("true, por eso me ejecuto"); 
} else {  
    console.log("false, por eso me ejecuto"); 
}

// Podemos poner condiciones intermedias 
const mNumero = prompt("¿Qué número estoy pensando?") 
if (mNumero < 5) {  
    alert("mNumero es bastante pequeño"); 
} else if (mNumero > 5) {  
    alert("vaya, mNumero se ha pasado"); 
} else {  
    alert("¡mNumero es 5!"); 
}

// operador suma
const suma = 1 + 2; // 3

// operador resta
const resta = 3 - 2; // 1

// operador producto
const producto = 2 * 4; // 8

// operador division
const division = 9 / 3; // 3

// operador potencia
const potencia = 3 ** 2; // 9

// operador modulo u operador resto
const modulo = 8 % 3; // 2

// La suma no sólo se puede utilizar con números
const concatenarStrings = "Hola" + " " + "mundo" + "!";

// Ejemplos curiosos
const sumaStringYNumero = 1 + "1" // "11"

const banana = "b" + "a" + "a" + "a" // "baaa"

// Precedencia de operadores
const expression1 = (3 + 7) * 10; // 100
const expression2 = 3 + 7 * 10; // 73
const expression3 = 2 ** 3 ** 2; // 512

// Operadores de incremento/decremento
let inicio = 5;
const sumaYAsigna = ++inicio; // 6
const asignaYSuma = inicio++; // 6
const restaYAsigna = --inicio; // 5
const asignaYResta = inicio--; // 5
console.log(inicio);

// Operadores de asignación
let x = 1;
let y = 2;
let z = 3;
x = y;
x += z;
x *= y;
x /= y;
x *= x;

// Operadores lógicos
const esVerdadQueSalvame = true;

// Operador AND
const cierto = true && true;
let noCierto = false && true;
noCierto = false && false;
noCierto = true && false;

// Operador OR
let cierto = true || true;
cierto = false || false;
cierto = true || false;
const noCierto = false || false;

/* for
    for (<expression inicial>; <condition>; <expression que actualiza>) {
    <instrucciones>
    };
*/
for (let i = 0; i < 10; i += 1){
    console.log(i)
}

// Con resta
for (let i = 10; i > 0; i -= 1){
    console.log(i)
}

// Múltiples variables
for (let i = 10, j = 0; i > j; i -= 1){
    console.log(i, j)
}