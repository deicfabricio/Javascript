function contar(){
    let ini = document.getElementById(`txti`)
    let fim = document.getElementById(`txtf`)
    let passo = document.getElementById(`txtp`)
    let res = document.getElementById(`res`)

    if (ini.value == 0 || fim.Value == 0 || passo.value == 0){
        res.innerHTML = `IMPOSSIVEL CONTAR !`
       // window.alert(`[error] Faltam Dados!`)
    } else {
        res.innerHTML = `Contando: <br>`    
        let i = Number(ini.value)
        let f = Number(fim.value)
        let p = Number(passo.value)
        if(p <= 0) {
            window.alert(`paaso invalido! considerando PASSO 1`)
            p = 1
        }
        if(i < f){
            // contagem crescente
             for(let c = i;c <= f; c += p){
        res.innerHTML += ` ${c} 👉`
       }
       res.innerHTML += `🏁`
        } else {
            //contagem regressiva
            for(let c = i; c >= f;c -= p){
                res.innerHTML += ` ${c} 👉`
            }
            res.innerHTML +=`🏁`
        }
    } 
}