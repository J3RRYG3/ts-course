//arrow
const multi = (x:number, y:number):number => x * y;

let result = multi(10,10);
console.log(result);

//function overloading
function combine(a:string,b:string):string;
function combine(a:number,b:number):number;
function combine(a:any,b:any):any{
    return a +b;
}

combine("Joe","Steve");
combine(22,10);

//next lesso 9