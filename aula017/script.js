let num = document.getElementById(`fnum`)
let lista = document.getElementById(`flista`)
let res = document.getElementById(`res`)
let valores = []

function limpar(){
    location.reload()
}

function isnumero(n){
    if(Number(n) >= 1 && Number(n) <= 100){
        return true
    } else {
        return false
    }
}

function inlista(n,l){
    if (l.indexOf(Number(n)) == -1){
        return false
    } else {
        return true
    }
}

function adicionar(){
    if (isnumero(num.value) && !inlista(num.value, valores)){
        valores.push(Number(num.value))
        let item = document.createElement(`option`)
        item.text = `valor ${num.value} foi adicionado.`
        lista.appendChild(item)
    } else {
      window.alert `valor invalido ou ja encontrado na lista.`
    }
    num.value = ``
    num.focus()
}

function finalizar(){
    if (valores == 0){
        window.alert `Adicione valores antes de finalizar!`
    } else {
        let tot = valores.length
        let maior = valores[0]
        let menor = valores[0]
        let soma = 0
        let media = 0
        for(let pos in valores){
            soma += valores[pos]
            if (valores[pos] > maior)
                maior = valores[pos]
            if (valores[pos] < menor)
                menor = valores[pos]
        }
        media = soma/tot
        res.innerHTML += `<p>O menor valor é o ${menor}</p>`
        res.innerHTML += `<p>O maior valor é o ${maior}</p>`
        res.innerHTML += `<p>Ao todo, temos ${tot} números cadastrados.</p>`
        res.innerHTML += `<p>A soma de todos os valores é ${soma}</p>`
        res.innerHTML += `<p>A média de todos os valores é ${media}`
    }
}