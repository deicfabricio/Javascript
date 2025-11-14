let num = document.getElementById("txtnum")
let res = document.getElementById("res")
let tab = document.getElementById("seltab")
let valores = []

function isnumero(n){
    if(n >= 1 && n <= 100){
        return true
    }else{
        return false
    }
}

function inlista (n,l){
    if(l.indexOf(Number(n)) != -1){
        return true
    }else{
        return false
    }
}

function adicionar(){
    if (isnumero(num.value) && !inlista(num.value,valores)){
        let item = document.createElement("option")
        item.text = `o numero ${num.value} foi adicionado`
        tab.appendChild(item)
        valores.push(Number(num.value))
        res.innerHTML = ``

    }else{
        window.alert("[error] numero invalido ou ja adicionado!")
    }
    num.value = ``
    num.focus()
}

function finalizar(){
    if(valores.length == 0){
        window.alert("adicione valores antes de finalizar ")
    }else{
        let tot = valores.length
        let maior = valores[0]
        let menor = valores[0]
        let soma = 0
        let media = 0
        for (let pos in valores) {
            soma += valores[pos]
            if (valores[pos] > maior){
                maior = valores[pos]
            }
            if(valores[pos] < menor){
                menor = valores[pos]
            }
        }
        media = soma / tot

        res.innerHTML = `<p> O Total de numeros adicionados foi de ${tot}. </p>`

        res.innerHTML += `<p> O Maior valor digitado foi ${maior}. </p>`

        res.innerHTML += `<p> O Menor valor digitado foi ${menor}. </p>`

        res.innerHTML += `<p> A Soma de todos os valores é de ${soma}. </p>`

        res.innerHTML += `<p> A Media dos valores é de ${media}. </p>`
    }
}