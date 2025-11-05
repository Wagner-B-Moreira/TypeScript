// tuplas 


// Declara uma variável "age" (idade) do tipo número e atribui o valor 5
let age: number = 5;

// Declara uma constante "Firtname" (nome) do tipo string e atribui o valor 'wagner'
const Firtname: string = 'wagner';

// Declara uma constante "isvalid" do tipo booleano e atribui o valor verdadeiro (true)
const isvalid: boolean = true;

// Declara uma variável "idk" (abreviação de "I don't know") com o tipo "any" 
// ou seja, ela pode receber qualquer tipo de valor (número, string, boolean, etc.)
let idk: any = 5;

// Aqui o "idk" recebe um novo valor numérico
idk = 12;

// E aqui o "idk" recebe um valor booleano (true)
// Isso é possível porque o tipo "any" permite qualquer tipo de dado
idk = true;

// Declara um array chamado "ids" que só pode conter números
const ids: number[] = [1, 2, 3, 4, 5, 6];

// Declara um array chamado "booleans" que só pode conter valores booleanos
const booleans: boolean[] = [true, false, true, false];

// Mostra no console o valor da variável "age"
console.log(age);

// ---------------------------------------------------// 

// tuplas 
const person: [number , string] = [1, 'wagner'] 


// listas de tuplas 
const people: [number, string][] =[
    [1, "jane"],
    [2, "doe"],
]
 

// intersection 
const producId: string | number | boolean = false 
console.log(age) 


// Enum 
enum Direction{
    Up = 1,
    Down = 2, 

} 

const direction = Direction.Up;
console.log(direction) 

// Type Assertios 

const productName: any  = 'bone' 
let  itemId: string 
