let num = [8,2,6]
num.sort()
num[3]=10
num.push(11)
console.log(num)
console.log(`o vetor tem ${num.length} posições`)
console.log(`o primeiro valor do vetor é ${num[0]}`)
let pos = num.indexOf(9)
if(pos == -1){
    console.log("o valor nao foi encontrado!")
}else{
    console.log(`o valor 6 esta na posição ${pos}`)
}



