/**
 * File name lowcase -> first-test.ts
 * class name - PascalCase -> loginTest(){}
 * function name - camelCase -> getString(){}
 * varible - camelCase
 * constan - upperCase -> PI
 * 
 * 
 */

//declaring variables
let age : number = 15;
let name : string = "Joe"
let isTrue: boolean = true;

/* -------TS types ----- 
number
string
boolean
any -> any value --> against TS - not recommended
unknow --> this is useful. you can compare and say that if the value es string do something
null
object {name : "Joe"} --> define object structures using types
array
union --> let a variable hold more than one type
tuple -->fixed length arrays with a specific types at each position
enums -->used to define a set of named constants
operator -> as, typeof, instanceof

----Operators------

Aritmetic
+ - * / %

asgiment
= += -=
comparison
>, <, =>, =<,
== equality operator --> tis convert one of the operators. not recommendable
=== strict quality operator --> recommended
!==  not

logical
&&, ||
bitwise
unary
++ -- 
ternary
type - type checking and type assertion (in TS)



*/

//ie. union
let x : string | number ;
x = "JOe";
x = 15;


//declaring arrays

//way 1 to declare an array
let number : number [] = [1,2,3,4,5]
let names1: string [] = ["joe","ruth","martha"]
//way 2 to declare an array
let names : Array<string> = ["joe","martha","Ruth"]

//tuples
let user:[string, number] = ["Joe", 15]

//enum
enum direction {
    UP,
    DOWN,
    LEFT,
    RIGHT
}

let move : direction = direction.RIGHT;

//defining object
let person : {name:string, age:number, address:string}={
    name : "Joe",
    age : 23,
    address:"la libertad"


}

//ternary operator
let newAge :number = 20;
let newResult: String = newAge >= 18 ? "Adult" : "Minor";
console.log(newResult);

//type operator
let str ="hello";
console.log(typeof str)

class Dog {}
const d = new Dog();
console.log(d instanceof Dog);

//concatenation
let s1:string = "way";
let s2:string = "2"
let s3:string = "automation"

//way1
console.log(s1 + s2 +s3);

//mixing strng and numbers
console.log(10+20+s1+s2+s3)