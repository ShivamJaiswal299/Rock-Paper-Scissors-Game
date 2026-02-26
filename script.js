let Rstat;
let LrBTN=document.querySelector(".rock-left");
let LpBTN=document.querySelector(".paper-left");
let LsBTN=document.querySelector(".scissor-left");
let RrBTN=document.querySelector(".rock-right");
let RpBTN=document.querySelector(".paper-right");
let RsBTN=document.querySelector(".scissor-right");
RrBTN.addEventListener("click",()=>{
    console.log("right rock clicked!");
    Rstat="rock";
});
RpBTN.addEventListener("click",()=>{
    console.log("right paper clicked!");
    Rstat="paper";
});
RsBTN.addEventListener("click",()=>{
    console.log("right scissor clicked!");
    Rstat="scissor";
});