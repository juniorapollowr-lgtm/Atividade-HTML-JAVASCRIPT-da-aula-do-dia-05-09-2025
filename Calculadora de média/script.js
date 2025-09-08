function calcularmedia(){
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let num3 = parseFloat(document.getElementById("num3").value);
    let num4 = parseFloat(document.getElementById("num4").value);

    let media = (num1+num2+num3+num4)/4;

    if (media >=7){
        document.getElementById("Resultado").innerText =
        "Sua média é:"+media+" Aprovado";
    } else{
        document.getElementById("Resultado").innerText =
        "Sua média é:"+media+" Reprovado"
    }
}




//let num1 = parseFloat(prompt("Digite a primeira nota: "));
//let num2 = parseFloat(prompt("Digite a segunda nota: "));
//let num3 = parseFloat(prompt("Digite a terceira nota: "));
//let num4 = parseFloat(prompt("Digite a quarta nota: "));

//media = (num1+num2+num3+num4)/4;

//if(media >=7){
//    alert("Sua média é:"+media+" Você está Aprovado");
//}else{
//    alert("Sua média é:"+media+" Você está Reprovado");
//}
