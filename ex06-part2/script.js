function carregar(){
    var data = new Date()
    var hora = data.getHours()
    var res = document.getElementById("texto")
    var imagem = document.getElementById("imagem")
     res.innerHTML = `agora são ${hora} horas`
    if(hora > 0 && hora < 12){
        // manha
        imagem.src = `pexels-250-manha.png`
       document.body.style.backgroundColor = "#e2cd9f"
    } else if (hora >= 12 && hora <= 18){
        // tarde
        imagem.src = "pexels-250-tarde.png"
        document.body.style.backgroundColor = "#b9846f"
    } else {
        //noite
        imagem.src ="pexels-250-noite.png"
       document.body.style.backgroundColor = "#515154"
    }

 }



