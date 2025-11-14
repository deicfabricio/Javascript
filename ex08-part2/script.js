function verificar(){
    var res = document.getElementById("res")
    var c = 1

    while (c <= 10){
        res.innerHTML += `<p> Bom dia ${c} </p>`
        c++
    }

     /* Estrutura: do while 
   do{
     res.innerHTML += `<p> Bom dia ${c} </p>`
     c++
    } while (c <= 10)
     */
}