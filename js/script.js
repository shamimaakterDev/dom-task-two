let increment=document.getElementById("increment");
let count=document.getElementById("count");
let decrement=document.getElementById("decrement");

let c=0;

increment.addEventListener("click",()=>{

c +=1;

count.innerText=c;

})

decrement.addEventListener("click",()=>{

if(c>0){
    c -=1;

count.innerText=c;

}



})