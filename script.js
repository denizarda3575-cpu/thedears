// =========================
// ROMANTİK SORU SİTESİ V1
// PART 1
// =========================

const question = document.getElementById("question");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const questions = [
{
question:"Bu soru sana Ayşenur...\n\nBeni seviyor musun? 🥺",
yes:"Ben de seni her halinle seviyorum. ❤️",
no:[
"Emin misin? 🥺",
"Bir daha düşün... 🤍",
"Son kararın mı? 😔",
"Artık başka seçenek kalmadı ❤️"
]
},

{
question:"Benimle bir kahve date'ine var mısın? ☕❤️",
yes:"Harikaaa! ☕❤️",
no:[
"Emin misin? ☕",
"Bence çok eğleniriz 😊",
"Son kez soruyorum 🥺",
"Kaçamazsın 😄"
]
}
];

let step=0;
let noCount=0;
let yesScale=1;
let noScale=1;
let typing=false;
let timer=null;

function resetButtons(){

yesBtn.style.display="inline-block";
noBtn.style.display="inline-block";

yesScale=1;
noScale=1;

yesBtn.style.transform="scale(1)";
noBtn.style.transform="scale(1)";

}

function typeWriter(text,callback){

clearTimeout(timer);

typing=true;

question.innerHTML="";

yesBtn.disabled=true;
noBtn.disabled=true;

let i=0;

function write(){

if(i<text.length){

if(text[i]=="\n"){
question.innerHTML+="<br>";
}else{
question.innerHTML+=text[i];
}

i++;

timer=setTimeout(write,45);

}else{

typing=false;

yesBtn.disabled=false;
noBtn.disabled=false;

if(callback){
callback();
}

}

}

write();

}

function showQuestion(){

resetButtons();

noCount=0;

typeWriter(questions[step].question);

}

showQuestion();
// =========================
// PART 2
// =========================


// EVET BUTONU

yesBtn.addEventListener("click",()=>{

if(typing) return;


typeWriter(questions[step].yes,()=>{

yesBtn.style.display="none";
noBtn.style.display="none";


setTimeout(()=>{


step++;


if(step < questions.length){

showQuestion();


}else{


question.innerHTML="";

typeWriter(
"Teşekkür ederim. ❤️\n\nSeni pişman etmeyeceğim.",
()=>{

yesBtn.style.display="none";
noBtn.style.display="none";

}

);


}


},2000);


});


});




// HAYIR BUTONU

noBtn.addEventListener("click",()=>{

if(typing) return;


if(noCount < 4){


typeWriter(
questions[step].no[noCount]
);


noCount++;



yesScale +=0.25;
noScale -=0.20;


if(noScale <0.2){

noScale=0.2;

}



yesBtn.style.transform=
`scale(${yesScale})`;


noBtn.style.transform=
`scale(${noScale})`;



}




if(noCount===4){


setTimeout(()=>{


noBtn.style.display="none";


typeWriter(
"Artık sadece doğru cevap kaldı ❤️"
);


},700);


}



});