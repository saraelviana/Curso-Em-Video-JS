function verificar(params) {
    var msg = window.document.getElementById("msg") // ID do html
    var img = window.document.getElementById("imagem")
    var data = new Date()
    var hora = data.getHours() 
    //var hora = 12; // pra testar
   // msg.innerHTML = `Agora sao ${hora} horas`

   if (fsex[0].checked) {
    // se a opção marcado(checked) for masculio [0]
    genero='homem'
    if (idade>=0 && idade>10) {
        // criança
        
    }else if (idade<21) {
        //jovem
        
    }else if (idade<40) {
        //adulto
        
    }else if (idade>51 && idade<70) {
        //senhor 
        
    }else if(idade>71){
        //mumia
        
    }
    
}


    if (hora >= 0 && hora < 12) {
        // bom dia
        img.src=''
        document.body.style.background="#e2cd9f" // muda o fundo que e azul para a cor da foto selecionada 
    } else if (hora >=12 && hora < 18) {
        // boa tarde
        img.src=""
        document.body.style.background="#5f72c565"
        
    }else{
        // boa noite
        img.src=""
        document.body.style.background="#55154"
    }
        
    
}
