let gameSeq = [];
let userSeq = [];
let btns = ["yellow" , "red","purple","green"];
//first we have to start game 
let started = false;
let level = 0;
let h2 = document.querySelector("h2");

document.addEventListener("keypress",function () {
    //game starts only once check if game is started or not if not then start 
    if(started == false){
        started = true;
        
        levelUp();
        //once the game is start call level up increase level
    }
   
});
function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },200);
}

function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },200);
}


function levelUp(){
    userSeq=[];
    level++;

    h2.innerText = "Level " + level;

    let rndInd = Math.floor(Math.random()*4);
    let rndColor = btns[rndInd];
    let rndBtn = document.querySelector(`.${rndColor}`);
    
    
    gameSeq.push(rndColor);
    btnflash(rndBtn);
}

function btnPress(){
  let btn = this;
  userflash(btn);

  userColor = btn.getAttribute("id");
  userSeq.push(userColor);
 
  check(userSeq.length-1);
}


let allb = document.querySelectorAll(".btn");
for(btn of allb){
    btn.addEventListener("click",btnPress);
}


function check(idx){

if(userSeq[idx] == gameSeq[idx]){
   if(userSeq.length == gameSeq.length){
    setTimeout(levelUp,1000);
   }
}
else{
    h2.innerText = `Game Over! Your score is ${level-1} . Press key to start.`;
    document.querySelector("body").style.color = "red";
    setTimeout(function () {
        document.querySelector("body").style.color = "black";
    },183);
    reset();
}
}

function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}