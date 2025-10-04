
console.log('Holi, teni pololi?')

/*
Tipos de datos


Primitivos

String -> Letras o textos '9'
integer -> Numeros enteros  
Float -> flotantes -> NO son estricticamente lo mismo que los decimales, pero fingimos que si
BigInt -> Numeros gigantes -> Requiere notación cientifica  5.4x10^34 
Boolean -> verdadero o falso -> Hay una categoria llamada falsys y truthys
undefined -> Variable no definida
null -> Tipo especial que tambien se puede considerar un objeto -> Varialbe con valor nulo
Symbol -> Crea una referencia unica para un valor primitivo -> Symbol('a')



Referenciales

funciones -> son procedimientos que se ejecutan con una sola referncia 
objetos -> Almacenan datos primitivos con una referencia de memoria


Array son objetos -> Esto es solo para Javascript

['1', '2', '3']

{
 0: '1',
 1: '2',
 2: '3'
}


*/

/* DOM -> Document Object Model */


// Selección de elementos html en Js

// Selectores por tipo de elemento

/* const tituloPrincipal = document.getElementsByTagName('h1')
const containers = document.getElementsByTagName('div')
console.log(containers)

const cards = document.getElementsByClassName('card')
console.log(cards)

const formSection = document.getElementById('form')
console.log(formSection)


//  Selectores de consulta
const tituloPrincipalQuery  = document.querySelector('h1')
const container = document.querySelector('#form')
console.log(container)

const cardsQuery = document.querySelectorAll('.card')
console.log(cardsQuery);
 */


/* h1Title.addEventListener('click', (event) => {
    event.currentTarget.style.color = '#e81034ff'
    event.currentTarget.classList.remove('text-white')
    })
    */
   /* 
   Como nombrar una función 
   - Primera palabra un verbo
   - Sobre que se ejecuta
   - Quien se ve afectado    
   */
  
  /*
  SOLID -> Son un conjunto de Principios de buenas Practicas -> POO 
  
  S -> Single Responsibility -> Responsabilidad Unica
  O -> Open/Close -> Abierto/Cerrado
  L -> Liskov Sustitution -> Sustitución de Liskov
  I -> Interface Segregation -> Segregación de Interfaces
  D -> Dependency Inversion -> Inversión de Dependencias
  
  
  Las funciones deben tener una única misión
  
  
  DRY -> Dont Repeat Yourself
  */
const h1Title = document.querySelector('h1');
const contenedorEjemplo = document.querySelector(".contenedor-ejemplo");
console.log(contenedorEjemplo)


const changeColor = (event, classAdd, classRemove = null) => {
    if(classRemove) event.currentTarget.classList.remove(classRemove)
    event.currentTarget.classList.add(classAdd)
}

h1Title.addEventListener( 'click', (event) => changeColor(event, 'text-danger', 'text-white'))
contenedorEjemplo.addEventListener('click', (event) => changeColor(event, 'fondo-verde'))




Math.random() * 10 // -> 0.00 y 9.99999........  No llega al numero de corte

Math.floor(Math.random() * 10) + 1// 1 -> 10

const genereteRandomNumberBetweenRange = (min, max) => {
    return Math.floor(Math.random() * ( max - min + 1)) + min
}

genereteRandomNumberBetweenRange(5, 20) // 5 hasta el 20 maximo