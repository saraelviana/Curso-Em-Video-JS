//alert('aloooooo') /* mensagem de alerta na tela */
function carregar(params) {
    var msg = window.document.getElementById("msg") // ID do html
    var img = window.document.getElementById("imagem")
    var data = new Date()
    var hora = data.getHours() 
    //var hora = 12; // pra testar
    msg.innerHTML = `Agora sao ${hora} horas`
    if (hora >= 0 && hora < 12) {
        // bom dia
        img.src='foto/foto d manham350.jpg'
        document.body.style.background="#e2cd9f" // muda o fundo que e azul para a cor da foto selecionada 
    } else if (hora >=12 && hora < 18) {
        // boa tarde
        img.src="foto/foto d fim de dia350.jpg"
        document.body.style.background="#5f72c565"
        
    }else{
        // boa noite
        img.src="foto/fotos d noite estrelado350.jpg"
        document.body.style.background="#55154"
    }
        
    
}

