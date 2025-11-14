let valores = [5,6,9,2,7]
console.log(valores)
/*for (let pos = 0; pos < valores.length; pos++){
    console.log(`a posiçao ${pos} tem o valor ${valores[pos]}`)
}*/

for (pos in valores){
    console.log(`a posiçao ${pos} tem o valor ${valores[pos]}`)
}
