Symptome = ["Est ce que vous avez de la fièvre ?", "Est ce que vous avez des vomit ou pas ?",
  "Est ce que vous avez de la diarrhée ?", "Est ce que vous avez des maux de tête ?", 
  "Est ce que vous toussez ?"]
let Condition = 0;
for (let i = 0; i < Symptome.length; i++) {
  let Reponse = prompt(Symptome[i], "");
  console.log(Reponse);
  if (Reponse == "o" || Reponse=="v" || Reponse=="oui"|| Reponse=="vrai" || Reponse=="true") {
    Condition=Condition+20;
  }
}
 console.log("vous avez donne "+ Condition + " Reponse positif au corona");
let Fin = "vous etes atteint de " + Condition+ "% du corona virus.";
console.log(Condition);
console.log(Fin);
if (Condition<=40) {
  alert("vous etes en bonne sante.")
}else if(Condition>40 && Condition<=60 ){
  alert( "vous devez aller a l'hopital.")
}else{
 alert( "vous devez rester en quarantaie.")
}
