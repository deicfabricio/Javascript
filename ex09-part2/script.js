function verificar(){
    var res = document.getElementById("res")
    for(var c = 1;c <= 10; c++){
        res.innerHTML += `<p> Bom dia ${c} </p>`
    }
}