/*
function verificar(params) {
    window.alert('FUNCIONOU')
    
} ASSIM VOCE ESTA ANTES SE A FUNÇÃO ESTA FUNCIONANDO
*/

function verificar(params) {
    var data = new Date()
    var ano = data.getFullYear()/*este vai pegar com 4 digitos */
    var fano = document.getElementById('txtano')
    var res = document.getElementById('res')
    /*var res = document.getElementByID("div#res") tambe pode */
    /*testando assim antes o IF  */
    //if (fano.value.length == 0 || fano.value > ano) {
        /*se o cara nao digitou o ano OU ENTAO o Fano for maior que o ANO ATUAL diga: */
    //    window.alert('[ERRO] Verificar dados e faça novamente')
        
    //}else{
    //    window.alert('tudo ok')
    //}
    if (fano.value.length == 0 || Number(fano.value) > ano) {
        window.alert('[ERRO] Verificar dados e faça novamente')
 
    }else{
        var fsex = document.getElementsByName('radsex') /* [0]-> masculino
                                                           [1]-> femenino */
        var idade = ano - Number(fano.value) /* data.getFullYear(ANO ATUAL) - valor que foi digitado em Fano */
        //res.innerHTML = ('sua idade e: '+ idade) deu certo do meu jeito mas vou tentar do dele, pois eu ja tinha acertado
        //res.innerHTML = `idade calculada e : ${idade}` aqui e so pra testar
        var genero='' // começou como string vazia
        var img = document.createElement('img')// fazendo dinamicamente pelo JS
        // vamos criar uma TAG  aqui no JS seria a mesma coisa que fazer no HTML -> 
        // <div id="res">
        //      Preencha os dados acima para ver o resultado
        //      <img id="foto">
        // </div>
        img.setAttribute('id' , 'foto')// aqui eu criei um img com atributo foto
    
        if (fsex[0].checked) {
            // se a opção marcado(checked) for masculio [0]
            genero='homem'
            if (idade>=0 && idade>10) {
                // criança
                img.setAttribute('src', 'curso-em-video-JAVASCRIPT/execiciosJS/exercicio 2/menino_350.jpg')
            }else if (idade<21) {
                //jovem
                img.setAttribute('src','')
            }else if (idade<40) {
                //adulto
                img.setAttribute('src','')
            }else if (idade>51 && idade<70) {
                //senhor 
                img.setAttribute('src','')
            }else if(idade>71){
                //mumia
                img.setAttribute('src','')
            }
            
        }else if (fsex[1].checked){
            genero='femenino'
            if (idade>=0 && idade>10) {
                // criança
                img.setAttribute('src','')
            }else if (idade<21) {
                //jovem
                img.setAttribute('src','')
            }else if (idade<40) {
                //adulto
                img.setAttribute('src','')
            }else if (idade>51 && idade<70) {
                //senhor 
                img.setAttribute('src','')
            }else if(idade>71){
                //mumia
                img.setAttribute('src','')
            }
            
        }else if (fsex[2].checked){
            genero='Anonimo'
            if (idade>=0 && idade>10) {
                // criança
                img.setAttribute('src','')
            }else if (idade<21) {
                //jovem
                img.setAttribute('src','')
            }else if (idade<40) {
                //adulto
                img.setAttribute('src','')
            }else if (idade>51 && idade<70) {
                //senhor 
                img.setAttribute('src','')
            }else if(idade>71){
                //mumia
                img.setAttribute('src','')
            }

                
            
        }


    }
    res.style.textAlign='center'
    res.innerHTML=`Detectamos ${genero} com ${idade} anos`
    res.appendChild(img)// appendChil = adicionar um conteudo embaixo, sem isso a imagem nao aparece
}
