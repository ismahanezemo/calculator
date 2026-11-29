function add(a,b) {
    return  a+b ;   
}

function subtract(a,b){
    return  a-b ;    
}

function multiply (a,b){
    return  a*b ;
}

function divide (a,b){
    return  a/b
}

let number = 0
let anotherNumber = 0 
let operator = ""

function operate(number , anotherNumber , operator) {
    if (operator === "+"){
        return add (number,anotherNumber);
    }else if (operator === "-"){
        return subtract(number,anotherNumber);
    }else if (operator === "*"){
        return multiply (number,anotherNumber);
    }else{
        return divide (number,anotherNumber)
    }
    
}