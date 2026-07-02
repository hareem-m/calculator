function add(n1, n2){
    return n1 + n2;
}

function subtract(n1, n2){
    return n1 - n2;
}

function multiply(n1, n2){
    return n1 * n2;
}

function divide(n1, n2){
    return n1 / n2;
}

let firstNumber = undefined;
let secondNumber = undefined;
let operator = "";

function operate(operatorIn, n1, n2){
    operator = "";
    if (operatorIn === "+") return add(n1, n2);
    if (operatorIn === "-") return subtract(n1, n2);
    if (operatorIn === "*") return multiply(n1, n2);
    if (operatorIn === "/") return divide(n1, n2);
}

// let numbers = document.querySelectorAll(".numbers");
// for (const number of numbers){
//     number.addEventListener()
// }

// let equals = document.querySelector("#equalsbtn");
// equals.addEventListener(() => {

// })

// function calculate(){
//     let numbers = document.querySelectorAll(".numbers");
//     for (const number of numbers){
//         number.addEventListener(() => firstNumber = number.textContent)
//     }
// }

// function getNumber(){
//     let digit;
//     let isNumber = true;
//     // while (isNumber) {
//     document.addEventListener('click', e => {
//         if(!e.target.matches('.numbers')){
//             isNumber = false;
//             return;
//         } 
//         digit = e.target.textContent;
//         });
//         firstNumber += digit;
    
//     return +firstNumber;
// }

// console.log(getNumber());

// function getNumber(){
//     let finalNo;
//     document.addEventListener('click', e => {
//         if(!e.target.matches('.numbers')) return finalNo;
//         finalNo += toString(e.target.textContent);
//         return finalNo += getNumber()
//     })
// }

// console.log(getNumber());
operator = "";
answerBox = document.querySelector("#answer");
document.addEventListener('click', e => {
    calculate(e);
})

function calculate(e){
    if (operator === ""){
        if (e.target.matches(".number")) answerBox.textContent += e.target.textContent;
    }
    if (e.target.matches(".operator")) {
        if (firstNumber === undefined) firstNumber = answerBox.textContent;
        operator = e.target.textContent;
        answerBox.textContent = "";
        console.log(firstNumber, operator);
    }
    if (operator != ""){
        if (e.target.matches(".number")) answerBox.textContent += e.target.textContent;
        if (e.target.matches("#equalsbtn")){
            secondNumber = answerBox.textContent;
            answerBox.textContent = operate(operator, +firstNumber, +secondNumber);
            firstNumber = operate(operator, +firstNumber, +secondNumber);
        }
    }
}
