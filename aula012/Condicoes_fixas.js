/*ao serve para intervalo de valores */
/*ela nao tem apenas a opção SIM ou NAO , ela tem a possibilidade de outros valores */
/*blocos de um valor e outro bloco de outro valor fixo */
/*temos 1 EXPRESSAO  e testos varios valores e depois eu volto para o fluxo do programa */
/*temos um comando para representar SWITCH */

//switch (EXPRESSAO) {
//    case value:
        // valor 1
//        break;

//    default: /* e o ELSE do switch*/
//        break; /* o BREAK e obrigatorio depois de cada CASE(valor)*/
//}

var agora = new Date();
var diaSemana = agora.getDay()
/**
 domingo =0
 segunda =1
 terça =2
 quarta =3
 quinta =4
 sexta =5
 sabado =6
 */
console.log(diaSemana) /** Res = 1 */
//if (diaSemana==0) { ->aqui ia fazer 1 por 1 igual ao do bom dia
//} -> vamos facilitar usando o SWITCH
switch (diaSemana) {
    case 0:
    console.log('domingo')
       break;
       case 1:
    console.log('segunda')
        break;
        case 2:
    console.log('terça')
        break;
        case 3: 
    console.log('quarta')
        break;
        case 4:  
    console.log('quinta')
        break;
        case 5: 
    console.log('sexta')
        break;
        case 6: 
    console.log('sabado')
        break;
    default:
        console.log('[erro] dia invalido')
        break;
}

/** funciona bem com string e numeros fixos, este e seu limite */