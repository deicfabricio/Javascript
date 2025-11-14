let num = [9,1,7,3]
console.log(num)
console.log(num.length)

/*
for(let pos= 0;pos < num.length; pos++){
    console.log(`a posição ${pos} tem o valor ${num[pos]}`)
}
*/

for(let pos in num){
    console.log(`a posição ${pos} tem o valor ${num[pos]}`)
}