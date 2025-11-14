function tabuada(){
    let num = document.getElementById("num")
    let tab = document.getElementById("seltab")
    if(num.value == 0){
        window.alert("[error] Verifique os dados e tente novamente!")
    }else{
      let n = Number(num.value)
      tab.innerHTML = ``
      for(let c = 1; c <= 10; c++){
        let item = document.createElement("option")
        item.value = `tab${c}`
        tab.appendChild(item)
        item.text = `${n} x ${c} = ${n*c}`
      }

    }

}