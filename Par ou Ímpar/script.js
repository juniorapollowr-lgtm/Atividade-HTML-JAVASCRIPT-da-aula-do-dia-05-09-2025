function contar(){
    let num1 = parseFloat(document.getElementById("num").value);

    if (num1 % 2 ===0){
        document.getElementById("resultado").innerText = "Resultado: Par"
    } else{
        document.getElementById("resultado").innerText = "Resultado: Ímpar"
    }
}