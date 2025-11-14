let num = [5,2,0,6]
num.push(1)
num.sort()
console.log(num)
console.log(`o vetor tem ${num.length} posiçoes`)
console.log(`o primeiro valor do vetor é ${num[0]}`)
let pos = num.indexOf(2)
if(pos == -1){
    console.log("o valor nao foi encontrado")
} else {
    console.log (`O valor esta na poiçao ${pos}`)
}
