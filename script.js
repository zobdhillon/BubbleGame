    let timer = 60;
    let score = 0;
    let hitRn = 0;

 
 
 function makeBubbles() {
    let clutter = "";

 for(let i= 1; i <= 144; i++) {
    let random = Math.floor(Math.random() * i);
    clutter += `<div class="bubble">${random}</div>`
 }

 document.querySelector("#panel-bottom").innerHTML = clutter;
 }

 function runTimer() {
    let settimer = setInterval(() => {
        if(timer > 0) {
            timer--;
        document.querySelector("#timerVal").textContent = timer;
     }else {
        clearInterval(settimer);
        document.querySelector("#panel-bottom").innerHTML = `<h1>Game Over</h1>
        <h2>Your Score is ${score}</h2>`;
     } 
    }, 1000)
 }

 function getNewHit() {
    hitRn = Math.floor(Math.random() * 10);
    document.querySelector("#hitVal").textContent = hitRn;
 }


 function increaseScore() {
    score += 10;
    document.querySelector("#scoreVal").textContent = score;
 }

document.querySelector("#panel-bottom").addEventListener("click", (e) => {
    let clickedNum = Number(e.target.textContent);
    if(clickedNum === hitRn) {
        increaseScore();
        makeBubbles();
        getNewHit();
    }
})

makeBubbles();
 getNewHit();
 runTimer();
 