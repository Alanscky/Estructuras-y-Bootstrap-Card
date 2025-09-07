
console.log("IF"); 
let edad = 20;
if(edad >= 18){
console.log("Eres mayor de edad");
}
console.log("FIN");

console.log("IF-ELSE");
let edad2 = 20;
if(edad2 >= 18){
console.log("Eres mayor de edad");
}else{
console.log("Eres menor de edad");
}
console.log("FIN");

console.log("COND ANIDADAS");
let edad3= 20;
let ine = true;
if (edad3>= 18){
if(ine){
console.log("Bienvenido al Shein");
}else{
console.log("No puedes entrar");
}
}else{
console.log("Eres menor de edad");
}
console.log("FIN");


console.log("MULTIPLE IF");
let dia = 'dd';
if(dia== 'lunes'){
console.log("Inicio de semana");
}else if(dia == 'martes'){
console.log("Segundo lunes");
}else if(dia == 'miercoles'){
console.log("Obligo");
}else if(dia == 'jueves'){
console.log("Precopeo");
}else if(dia == 'viernes'){
console.log("viernes");
}else{
console.log("Descanso");
}
console.log("FIN");


console.log("MULTIPLE SWITCH");
let dia2 = 'sabado'; 
switch(dia2){
case 'lunes':
console.log("Inicio");
break;
case 'martes':
console.log("Segundo");
break;
case 'miercoles':
console.log("Onbligo");
break;
case' jueves':
console.log("pre viernes");
break;
case'viernes':
console.log("viernes");
break;
default:
console.log("sabado");
break;
}
console.log("FIN");

console.log("FOR");
for (let i = 1; i<= 5; i++){ console.log("Hola: " +i);
}
console.log("FIN");
console.log("FOR IN");
const miArray= ["a", "b","c"]; 
for (let indice in miArray){
console.log(indice);
}
console.log("FIN");

console.log("WHILE");
let contador = 1;
while(contador <=5){
console.log("Contador: " + contador);
contador++;
}
console.log("FIN");


const calificaciones = [9,7,10,5,6];
for (let i=0; i < calificaciones.length; i++){
 console.log(calificaciones[i]);
}
console.log("FIN");

console.log("DO WHILE");
let numero= 0;
do{
console.log("numero: " + numero);
numero++;
}while(numero < 3);
console.log("FIN");

console.log("BREAK Y CONTINUE");
for(let i=1; i<10;i++){
if(i==3) continue;
if(i==5) break;
console.log("i= " + i);
}
console.log("FIN");