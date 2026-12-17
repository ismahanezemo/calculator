const digits = document.querySelectorAll(".digit");
const display = document.querySelector(".display");
const equal = document.querySelector(".equal");
const operators = document.querySelectorAll(".operator");
const backspace = document.querySelector(".delete");
const percentage = document.querySelector(".percentage");
const clear = document.querySelector(".redBtn");
const decimals = document.querySelector(".decimal")
const buttons = document.querySelectorAll("button");


function add(a,b) {
    return  Math.round((a+b) * 1000) / 1000 ;   
}

function subtract(a,b){
    return  Math.round((a-b) * 1000) / 1000 ; ;    
}

function multiply (a,b){
    return Math.round((a*b) * 1000) / 1000 ; 
}

function divide (a,b){
    if ((b === 0)){
        return "Undefined !"
    }
    return  Math.round((a/b) * 1000) / 1000 ;
}



let number = ""
let anotherNumber = "" 
let operator = ""
let newcal = false ;

function operate(number , anotherNumber , operator) {
    number = Number (number);
    anotherNumber = Number (anotherNumber);
    if (operator === "+"){
        return add (number,anotherNumber);
    }else if (operator === "-"){
        return subtract(number,anotherNumber);
    }else if (operator === "x"){
        return multiply (number , anotherNumber);
    }else {
        return divide (number , anotherNumber);
    }
    
};

operators.forEach(operat =>{
    operat.addEventListener("click" , () =>{

        if (anotherNumber===""){
            operator = operat.textContent ;
        }else{
            number = operate(number , anotherNumber , operator);
            operator =operat.textContent ;
            display.textContent=number ;
            anotherNumber= "" ;
        }
    })
})

digits.forEach(digit =>{
   digit.addEventListener("click" , () =>{
        if(operator === ""){
            number = number + digit.textContent
            display.textContent = number ; 
        }else {
            anotherNumber = anotherNumber +digit.textContent
            display.textContent = anotherNumber ;  
        }       
    })
})


equal.addEventListener("click" , () =>{
    newcal != newcal ;
    display.textContent = operate(number , anotherNumber , operator);
    if ((number === "")||(anotherNumber==="")||(operator==="")){
        display.textContent = "Error" ;
    }
    number = "";
    anotherNumber = "" ;
    operator = "";
});

backspace.addEventListener("click" , () =>{
    console.log (number , anotherNumber , operator)
    if (operator===""){
        number = number.slice(0,-1) ;
        display.textContent = number ;
    } else if (anotherNumber != ""){
        anotherNumber = anotherNumber.slice(0,-1) ;
        display.textContent = anotherNumber;
    }
    
})

percentage.addEventListener("click" , () =>{
    if (operator === ""){
        number = number / 100 ;
        display.textContent = number ;
    }else {
        anotherNumber = anotherNumber/100 ; 
        display.textContent = anotherNumber
    }
})

clear.addEventListener("click" , () =>{
    display.textContent = ""; 
    number = "" ;
    anotherNumber = "" ;
    operator = "" ;
})

decimals.addEventListener("click" , () =>{
    if ((operator === "")&&(!number.includes("."))){
        number = number + decimals.textContent ;
        display.textContent = number ;
    }else if((operator !== "")&&(!anotherNumber.includes("."))) {
        anotherNumber = anotherNumber + decimals.textContent ; 
        display.textContent = anotherNumber
    }
})

document.addEventListener("keydown" , (event) =>{
    console.log("keyboard detected:" , event.key)
    const keyMap = {
        "Enter" : "=",
        "Backspace": "x»",
        "+" : "+" ,
        "-" : "-" ,
        "/" : "÷" ,
        "*" : "x" ,
    };
    const key = keyMap[event.key] || event.key;

    const button = [...buttons].find(button => button.textContent === key);
    
    if (button){
        button.click();
    }
})



