let meunome = prompt ("Como é seu nome?")
console.log("Qual é seu e-mail?")
let MeuEmail = prompt("Digite seu e-mail:")
console.log("Meu e-mail é: " + MeuEmail)
console.log("Qual é sua idade?");
let SuaIdade = 18; 
if (SuaIdade >= 18){
    console.log("Você tem " + SuaIdade + ", portanto pode tirar CNH");
}
else{
    console.log('Você tem ' + SuaIdade + ' anos. Não pode tirar CNH!'); 
}
alert('Olá ' + meunome + ', você tem ' + SuaIdade + ' de idade!');