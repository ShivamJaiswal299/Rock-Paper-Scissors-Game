let Ystat;
let Cstat;
let Cwincount=0;
let Ywincount=0;
let resulttext=document.querySelector(".result");
let LrBTN=document.querySelector(".rock-left");
let LpBTN=document.querySelector(".paper-left");
let LsBTN=document.querySelector(".scissor-left");
let RrBTN=document.querySelector(".rock-right");
let RpBTN=document.querySelector(".paper-right");
let RsBTN=document.querySelector(".scissor-right");
let allBTN=document.querySelectorAll(".image");
let reset = document.querySelector(".reset");

let computerChoice=()=>{
    let avChoices = ["rock","paper","scissor"];
    let number=Math.floor(Math.random()*3);
    console.log(`Computer choice was ${avChoices[number]}`);
    return avChoices[number];
}

let decider=()=>{
    if(Ystat==Cstat){
        return -1;
    }
    else if((Ystat=="rock" && Cstat=="scissor") || (Ystat=="paper" && Cstat=="rock")||(Ystat=="scissor" && Cstat=="paper") ){
        return 1;
    }
    else{
        return 0;
    } 
}
// right rock is clicked
RrBTN.addEventListener("click",()=>{
console.log("right rock clicked!");
Ystat="rock";
RrBTN.classList.add("select");
RrBTN.style.pointerEvents="none";
RpBTN.style.pointerEvents="none";
RsBTN.style.pointerEvents="none";
Cstat=computerChoice();
if(Cstat=="rock"){
    setTimeout(()=>{
        LrBTN.classList.add("select");
    },1000);
}
else if(Cstat=="paper"){
    setTimeout(()=>{
    LpBTN.classList.add("select");
    },1000);
}
else if(Cstat=="scissor"){
    setTimeout(()=>{
    LsBTN.classList.add("select");
    },1000);
}
LrBTN.style.pointerEvents="none";
LpBTN.style.pointerEvents="none";
LsBTN.style.pointerEvents="none";
let result=decider();
if(result==1){
    console.log("You win");
    resulttext.innerHTML="<p>YOU</p><br><p>WIN</p>";
    setTimeout(()=>{
        resulttext.classList.remove("hidden");
    },2000);
    setTimeout(()=>{
        resulttext.classList.add("hidden");
    },4000);
    Ywincount++;
    setTimeout(()=>{
    document.querySelector(".yourscore").innerText=Ywincount;    
    },4000);
    setTimeout(()=>{
    RrBTN.classList.remove("select");
    LrBTN.classList.remove("select");
    LpBTN.classList.remove("select");
    LsBTN.classList.remove("select");
    RrBTN.style.pointerEvents="auto";
    RpBTN.style.pointerEvents="auto";
    RsBTN.style.pointerEvents="auto";
    },4000);
}
else if(result==-1){
    console.log("Draw");
    resulttext.innerHTML="<p>DRAW</p>";
    setTimeout(()=>{
        resulttext.classList.remove("hidden");
    },2000);
    setTimeout(()=>{
        resulttext.classList.add("hidden");
    },4000);
    setTimeout(()=>{
    RrBTN.classList.remove("select");
    LrBTN.classList.remove("select");
    LpBTN.classList.remove("select");
    LsBTN.classList.remove("select");
    RrBTN.style.pointerEvents="auto";
    RpBTN.style.pointerEvents="auto";
    RsBTN.style.pointerEvents="auto";
    },4000);
}
else{
    console.log("computer win");
    resulttext.innerHTML="<p>COMPUTER</p><br><p>WIN</p>";
    setTimeout(()=>{
        resulttext.classList.remove("hidden");
    },2000);
    setTimeout(()=>{
        resulttext.classList.add("hidden");
    },4000);
    Cwincount++;
    setTimeout(()=>{
    document.querySelector(".computerscore").innerText=Cwincount;
    },4000);
    setTimeout(()=>{
    RrBTN.classList.remove("select");
    LrBTN.classList.remove("select");
    LpBTN.classList.remove("select");
    LsBTN.classList.remove("select");
    RrBTN.style.pointerEvents="auto";
    RpBTN.style.pointerEvents="auto";
    RsBTN.style.pointerEvents="auto";
    },4000);
}
});
// right paper was clicked
RpBTN.addEventListener("click",()=>{
console.log("right paper clicked!");
Ystat="paper";
RpBTN.classList.add("select");
RrBTN.style.pointerEvents="none";
RpBTN.style.pointerEvents="none";
RsBTN.style.pointerEvents="none";
Cstat=computerChoice();
if(Cstat=="rock"){
    setTimeout(()=>{
    LrBTN.classList.add("select");
    },1000);
}
else if(Cstat=="paper"){
    setTimeout(()=>{
    LpBTN.classList.add("select");
    },1000);
}
else if(Cstat=="scissor"){
    setTimeout(()=>{
    LsBTN.classList.add("select");
    },1000);
}
LrBTN.style.pointerEvents="none";
LpBTN.style.pointerEvents="none";
LsBTN.style.pointerEvents="none";
let result=decider();
if(result==1){
    console.log("You win");
    resulttext.innerHTML="<p>YOU</p><br><p>WIN</p>";
    setTimeout(()=>{
        resulttext.classList.remove("hidden");
    },2000);
    setTimeout(()=>{
        resulttext.classList.add("hidden");
    },4000);
    Ywincount++;
    setTimeout(()=>{
    document.querySelector(".yourscore").innerText=Ywincount;    
    },4000);
    setTimeout(()=>{
    RpBTN.classList.remove("select");
    LrBTN.classList.remove("select");
    LpBTN.classList.remove("select");
    LsBTN.classList.remove("select");
    RrBTN.style.pointerEvents="auto";
    RpBTN.style.pointerEvents="auto";
    RsBTN.style.pointerEvents="auto";
    },4000);
}
else if(result==-1){
    console.log("Draw");
    resulttext.innerHTML="<p>DRAW</p>";
    setTimeout(()=>{
        resulttext.classList.remove("hidden");
    },2000);
    setTimeout(()=>{
        resulttext.classList.add("hidden");
    },4000);
    setTimeout(()=>{
    RpBTN.classList.remove("select");
    LrBTN.classList.remove("select");
    LpBTN.classList.remove("select");
    LsBTN.classList.remove("select");
    RrBTN.style.pointerEvents="auto";
    RpBTN.style.pointerEvents="auto";
    RsBTN.style.pointerEvents="auto";
    },4000);
}
else{
    console.log("computer win");
    resulttext.innerHTML="<p>COMPUTER</p><br><p>WIN</p>";
    setTimeout(()=>{
        resulttext.classList.remove("hidden");
    },2000);
    setTimeout(()=>{
        resulttext.classList.add("hidden");
    },4000);
    Cwincount++;
    setTimeout(()=>{
    document.querySelector(".computerscore").innerText=Cwincount;
    },4000);
    setTimeout(()=>{
    RpBTN.classList.remove("select");
    LrBTN.classList.remove("select");
    LpBTN.classList.remove("select");
    LsBTN.classList.remove("select");
    RrBTN.style.pointerEvents="auto";
    RpBTN.style.pointerEvents="auto";
    RsBTN.style.pointerEvents="auto";
    },4000);
}
});
// right scissor is clicked
RsBTN.addEventListener("click",()=>{
console.log("right scissor clicked!");
Ystat="scissor";
RsBTN.classList.add("select");
RrBTN.style.pointerEvents="none";
RpBTN.style.pointerEvents="none";
RsBTN.style.pointerEvents="none";
Cstat=computerChoice();
if(Cstat=="rock"){
    setTimeout(()=>{
        LrBTN.classList.add("select");
    },1000);
}
else if(Cstat=="paper"){
    setTimeout(()=>{
    LpBTN.classList.add("select");
    },1000);
}
else if(Cstat=="scissor"){
    setTimeout(()=>{
    LsBTN.classList.add("select");
    },1000);
}
LrBTN.style.pointerEvents="none";
LpBTN.style.pointerEvents="none";
LsBTN.style.pointerEvents="none";
let result=decider();
if(result==1){
    console.log("You win");
    resulttext.innerHTML="<p>YOU</p><br><p>WIN</p>";
    setTimeout(()=>{
        resulttext.classList.remove("hidden");
    },2000);
    setTimeout(()=>{
        resulttext.classList.add("hidden");
    },4000);
    Ywincount++;
    setTimeout(()=>{
    document.querySelector(".yourscore").innerText=Ywincount;    
    },4000);
    setTimeout(()=>{
    RsBTN.classList.remove("select");
    LrBTN.classList.remove("select");
    LpBTN.classList.remove("select");
    LsBTN.classList.remove("select");
    RrBTN.style.pointerEvents="auto";
    RpBTN.style.pointerEvents="auto";
    RsBTN.style.pointerEvents="auto";
    },4000);
}
else if(result==-1){
    console.log("Draw");
    resulttext.innerHTML="<p>DRAW</p>";
    setTimeout(()=>{
        resulttext.classList.remove("hidden");
    },2000);
    setTimeout(()=>{
        resulttext.classList.add("hidden");
    },4000);
    setTimeout(()=>{
    RsBTN.classList.remove("select");
    LrBTN.classList.remove("select");
    LpBTN.classList.remove("select");
    LsBTN.classList.remove("select");
    RrBTN.style.pointerEvents="auto";
    RpBTN.style.pointerEvents="auto";
    RsBTN.style.pointerEvents="auto";
    },4000);
}
else{
    console.log("computer win");
    resulttext.innerHTML="<p>COMPUTER</p><br><p>WIN</p>";
    setTimeout(()=>{
        resulttext.classList.remove("hidden");
    },2000);
    setTimeout(()=>{
        resulttext.classList.add("hidden");
    },4000);
    Cwincount++;
    setTimeout(()=>{
    document.querySelector(".computerscore").innerText=Cwincount;
    },4000);
    setTimeout(()=>{
    RsBTN.classList.remove("select");
    LrBTN.classList.remove("select");
    LpBTN.classList.remove("select");
    LsBTN.classList.remove("select");
    RrBTN.style.pointerEvents="auto";
    RpBTN.style.pointerEvents="auto";
    RsBTN.style.pointerEvents="auto";
    },4000);
}
});
reset.addEventListener("click",()=>{
    Cwincount=0;
    Ywincount=0;
    document.querySelector(".yourscore").innerText=Ywincount;
    document.querySelector(".computerscore").innerText=Cwincount;
});