let contasorte = 0;
let contaazar = 0;

function sorte(){
    let min = 0;
    let max = 100;
    let dif = max - min +1;
    let aleatorio = Math.random();
    let num = min + Math.trunc(dif * aleatorio);

    let mostrar = document.getElementById('resultado');
    

    if(num > 50){
        contasorte++;
        mostrar.innerHTML = `<p>FARMOU AURA✋🗿🤚: ${num}</p><img src="https://static.wikia.nocookie.net/roblox/images/5/5c/Johnny_Aura.webp/revision/latest/thumbnail/width/360/height/450?cb=20260424063035">`;

    }else{
        contaazar++;
        mostrar.innerHTML = `<p>PERDEU AURA HAHAAH💸💸: ${num}</p><img src="https://i.redd.it/huk7x9kp29eg1.jpg">`;

    }
 
    
     if(num == 100){

        alert ("chegou aos meus pés, pelo menos isso ");
    }

    if(num == 67){

        alert ("que betinha perdeu t9oda a sua aura em um jogo simples como esse");
    }
}