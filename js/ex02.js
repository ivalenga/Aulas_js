/*Variáveis em JS*/
var frase
frase = "Aqui temos uma String"
alert(frase)

/*Fazendo entrada de dados para uma variável*/
var nome 
nome=prompt("Digite o seu nome: ")
alert("Bem vindo, " +nome)

/*Exibindo idade*/
var idade
idade=prompt("Digite sua idade")
alert("Sua idade é " +idade+ " anos")

/*Operações aritméticas com JS*/
var n1, n2, r
n1=14
n2= 20

r= n1 + n2
alert("O resultado da soma entre" +n1+"+"+n2+"="+r)
/*Considere que os valores n1 e n2 sejam digitados pelo usuário*/
n1=prompt("Digite um número")
n2=prompt("Digite outro número")
r= n1 + n2
alert("O resultado da soma entre" +n1+"+"+n2+"="+r)
/*Prompt sempre usa o que foi digitado como string*/
/*Com conversão adequada*/
n1=parseInt(prompt("Digite um número"))
n2=parseInt(prompt("Digite outro número"))
r= n1 + n2
alert("O resultado da soma entre" +n1+"+"+n2+"="+r)  