// functions --> you just need to add the keyword "function" to start a function

function printHello():void{
    console.log("Hello")
}

//to execute a function, you need to call it
printHello();

//functions with parameters
function log(msg:string):void{
    console.log(msg);
}

log("hello parameter");


//function with return type "string"
function greet(name:string):string{
    return `hello, ${name}:!`;

}

let greeting=greet("Sven");
console.log(greeting)

//function with multiple parameters
function addition(n1:number, n2: number):number{
    return n1+n2;
}
let result = addition(5,10);

console.log(result)

//optional parameters
function welcome(name:string, age?:number): string{
    return age? `Hello, ${name}, age ${age}`: `Hello,${name}`;
}

console.log(welcome("Joe"));
console.log(welcome("Maria",15));