function contar(){
    var ini = document.getElementById("ini")
    var fim = document.getElementById("fim")
    var passo = document.getElementById("passo")
    var res = document.getElementById("res")
    if(ini.value == 0 || fim.value == 0){
        window.alert("[error] preencha os dados e tente novamente!")
        res.innerHTML = "Impossivel Contar!"
    }else{
        let i = Number(ini.value)
        let f = Number(fim.value)
        let p = Number(passo.value)
        res.innerHTML = "Contando: <br>"
        if (p <= 0){
            window.alert ("passo invalido, considerando passo 1!")
            p = 1
        }
        if(i < f){
            // contagem progressiva
         for(let c = i ;c <= f ;c += p){
          res.innerHTML += `${c}👉`
       }
        }else{
            // contagem regressiva
            for(let c = i ;c >= f ;c -= p){
                res.innerHTML += `${c}👉`
            }
        }
        res.innerHTML += `🏁`
    }
}