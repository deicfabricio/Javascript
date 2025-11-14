function verificar(){
    var ano = new Date()
    var ano_atual = ano.getFullYear()
    var ano_nasc = document.getElementById("txtano")
    var res = document.getElementById("res")
    Number(ano_nasc)
    if(ano_nasc.value == 0 || ano_nasc.value > ano_atual){
       window.alert ("[error] Verifique os dados e tente novamente!")
    } else {
        var fsex = document.getElementsByName("radsex")
        var idade = ano_atual - ano_nasc.value
        var genero = ``
        var img = document.createElement("img")
        img.setAttribute("id", "foto")
        if(fsex[0].checked){
            var genero = "homem"
            if(idade >= 0 && idade < 10){
                //bebe
                img.setAttribute("src","foto-bebe-m.jpg")
            } else if(idade < 21){
                //jovem
                img.setAttribute("src","foto-adolescente-m.jpg")
            } else if(idade < 51){
                //adulto
                img.setAttribute("src","foto-adulto-m.jpg")
            } else {
                //idoso
                img.setAttribute("src","foto-idoso-m.jpg")
            }
        }else if (fsex[1].checked){
            var genero = "mulher"
             if(idade >= 0 && idade < 10){
                //bebe
                img.setAttribute("src","foto-bebe-f.jpg")
            } else if(idade < 21){
                //jovem
                 img.setAttribute("src","foto-adolescente-f.jpg")
            } else if(idade < 51){
                //adulto
                 img.setAttribute("src","foto-adulto-f.jpg")
            } else {
                //idoso
                 img.setAttribute("src","foto-idoso-f.jpg")
            }
        }
        res.style.textAlign = "center"
        res.innerHTML = `<p> Detectamos ${genero} com ${idade} anos. </p>`
        res.appendChild(img)
    }
}