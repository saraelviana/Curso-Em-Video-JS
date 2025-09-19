
var agora = new Date() /*sempre Date*/
/*temos que criar 1 variavel (AGORA) */
var hora = agora.getHours() /*voce pode pegar ano dia minuto */
console.log('agora sao exatamete '+hora )
if (hora>6 && hora<=12) {
    console.log('bom dia')
    
}else if (hora>=13 && hora<=17 ) {
        console.log('boa tarde')
        
    }else if(hora>=18 && hora<=20){ 
        console.log("boa noite")
    }else if (hora>=21 && hora<=22) {
        console.log('vai dormir meu')
        
    }else if (hora>=23 ){
        console.log('e madrugada ')
        
    }else if (hora>=1 && hora<=3) {
        console.log('vai tranzar')
        
    } else { console.log('sai da merda da internet')
        
    }
        
   
