const numerorandom = Math.floor((Math.random()*100)+1)
const numero = document.getElementById("numero")
const resultado = document.getElementById("resultado")

function comprobar () {
    if(numerorandom==numero.valueAsNumber){
        resultado.innerText= "Felicidades encontraste el número"
    }
    else{
        if(numerorandom<numero.valueAsNumber){
            resultado.innerText= "El número es mas pequeño"
        }
        else{
            resultado.innerText= "El número es mas grande"
        }
    }
}