var idade=67
console.log('voce tem idade' + idade)
if (idade<16) {
    console.log('voce nao pode votar')
    /*em js para imprimir na tela e console.log*/ 
}else{
    if (idade <18 || idade>65){
        /*se idade for < 18 OU a idade for ACIMA DE 65*/
        console.log('voto opcional')
    } else {
        console.log('voto obrigatorio')
    }
}