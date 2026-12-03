let nota1trim;
let nota2trim;
let resultado;

function calcular(){
    nota1trim = Number (prompt("Digite a nota do 1 trimestre seu boçau:"))
    nota2trim = Number (prompt("Digite a nota do 2 trimestre vazendo favor:"))

    resultado = 180 - (nota1trim + nota2trim);
   
    if(resultado <= 0){
        alert("AHAHAHA💸💸 Sabia que você era só mais um betinha sem aura que nem passou de ano");
    } 
    
    else{
        alert( "Você precisa tirar"  + resultado +  " no terceiro trimestre para alcançar 0,01% do meu poder");
    }
}
 