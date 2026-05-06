let btn20=document.getElementById("btn20");
let btn30=document.getElementById("btn30");
let btn40=document.getElementById("btn40");
let btn60=document.getElementById("btn60");

let p=document.getElementById("timerpara");

let uniqueId;

function startTimer(seconds){

    clearInterval(uniqueId);
    let count=seconds;
    p.textContent=count+" seconds left";
    uniqueId=setInterval(function(){
        count--;
        if(count>0){
            p.textContent=count+" seconds left";

        }
        else{
            p.textContent="Time's up!";
            clearInterval(uniqueId);
        }
           
    },1000);
}
btn20.onclick=function(){
    startTimer(20);
}
btn30.onclick=function(){
    startTimer(30);
}
btn40.onclick=function(){
    startTimer(40);
}
btn60.onclick=function(){
    startTimer(60);
}