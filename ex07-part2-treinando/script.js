function verificar(){
    var data = new Date()
    var ano_atual = data.getFullYear()
    var ano_nasc = document.getElementById("txtano")
    Number(ano_nasc)
    var res = document.getElementById("res")
    if(ano_nasc.value == 0 || ano_nasc.value > ano_atual){
        window.alert("[error] Verifique os dados e tente novamente!")
    }else{
        var idade = ano_atual - ano_nasc.value
        var sexo = document.getElementsByName("radsex")
        var sexfm = ``
        var img = document.createElement("img")
        img.setAttribute("id","foto")

        if(sexo[0].checked){
            var sexfm = "homem"
            if(idade > 0 && idade <= 10){
                //criança
                img.src = "foto-bebe-m.jpg"
            }else if (idade <= 28){
                // jovem
                img.src = "foto-adolescente-m.jpg"
            }else if (idade <= 60){
                // adulto
                img.src = "foto-adulto-m.jpg"
            }else{
                // idoso
                img.src ="foto-idoso-m.jpg"
            }

        }else if(sexo[1].checked){
            var sexfm = "mulher"
                if(idade > 0 && idade <= 10){
                //criança
                img.src = "foto-bebe-f.jpg"
            }else if (idade <= 28){
                // jovem
                img.src = "foto-adolescente-f.jpg"
            }else if (idade <= 60){
                // adulto
                img.src = "foto-adulto-f.jpg"
            }else{
                // idoso
                img.src ="foto-idoso-f.jpg"
            }

        }
        res.innerHTML = `<p> Detectamos ${sexfm} de ${idade} anos. </p>`
        res.appendChild(img)
    }

}