console.log("hello world")


function getComputerChoice() {
    const numero = Math.floor(Math.random() * 3)

   if  (numero === 0 ) {
    return "carta"
   }
    else if (numero ===1){
        return "forbice"
    }
    else {
        return "sasso"
    }

}
console.log (getComputerChoice())