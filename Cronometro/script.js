function contador(){
    let num1 = parseFloat(document.getElementById("num1").value);
    let i = num1;

    const intervalo = setInterval(() => {
        document.getElementById("resultado").innerText = "Resultado: "+i;
        i--;
        if (i<0){
            clearInterval(intervalo);
        }
    }, 500);
}


//let num1 = parseFloat(prompt("Insira o numero"))
//for (let i = num1; i >= 0; i--){
//alert(i);
// }