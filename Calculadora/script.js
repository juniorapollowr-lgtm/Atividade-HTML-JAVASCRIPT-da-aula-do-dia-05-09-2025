
function somab(){
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let soma = (num1+num2)
    document.getElementById("resultado").innerText =
    "Resultado: "+soma
};
function subb(){
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let sub = (num1-num2)
    document.getElementById("resultado").innerText =
    "Resultado: "+sub
};
function mulb(){
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let mul = (num1 * num2)
    document.getElementById("resultado").innerText =
    "Resultado: "+mul
};
function divb(){
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let div = (num1/num2)
    document.getElementById("resultado").innerText =
    "Resultado: "+div
};
//let num1 = parseFloat(prompt("Digite o primeiro numero"));
//let num2 = parseFloat(prompt("Digite o segundo numero"));
//let escolha = prompt("Escolha a operação: '+', '- ', '*', '/'")
//let soma = (num1+num2);
//let subtração = (num1-num2);
//let multiplicação = (num1*num2);
//let divisão = (num1/num2);
//if (escolha=="+"){
//    alert(soma)
//};
//if (escolha=="-"){
//    alert(subtração)
//};
//if (escolha=="*"){
//    alert(multiplicação)
//};
//if (escolha=="/"){
//    alert(divisão)
//};
