const body = document.querySelector('body');
const cursor = document.querySelector('.cursor');
const box = document.querySelector('.box');

const field = ["Codder", "Designer", "Freelancer", "Web-Developer"];
let fieldIndx = 0;
let spellIndx = 0;
typingEffect();
body.addEventListener("mousemove",function(coordinate){
     cursor.style.top = coordinate.y + 'px'
     cursor.style.left = coordinate.x + 'px'
     console.log(coordinate);
})
function typingEffect() {
    spellIndx++;

    box.innerHTML = `<h2>"I am ${field[fieldIndx].slice(0,1)=== "A" || field[fieldIndx].slice(0,1)=== "I" ? "an" : "a"} <span>${field[fieldIndx].slice(0, spellIndx)}"</span></h2>`;

    if (spellIndx === field[fieldIndx].length) {
        spellIndx=0;
        fieldIndx++;
    }

    if (fieldIndx === field.length) {
        fieldIndx = 0;
    }
    setTimeout(typingEffect, 300);

    
}

