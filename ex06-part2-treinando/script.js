function carregar(){
    /*cores
   manha #e2cd9f
   tarde #b9846f
   noite #515154
    */

    var data = new Date()
    var hora = data.getHours()
    var texto = document.
    getElementById("msg")
    var imagem = document.getElementById("imagem")
     texto.innerHTML = `Agora são ${hora} horas`
    if(hora >= 0 && hora < 12){
        //bom dia
        imagem.src = "pexels-250-manha.png"
        document.body.style.backgroundColor = "#e2cd9f"
    }else if(hora <= 18){
        //boa tarde
          imagem.src = "pexels-250-tarde.png"
        document.body.style.backgroundColor = " #b9846f"
    }else{
        //boa noite
          imagem.src = "pexels-250-noite.png"
        document.body.style.backgroundColor = "#515154"
    }

}