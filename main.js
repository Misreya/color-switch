var d = document;

var r = document.querySelector(':root');

  /* 0, 30, 60, 210, 250, 271, 322*/ 

/* 1. Clicking a clr changes the floating variable to desired hue,
 2. Clicking 'Confirm' actually links the js variable value to the css root variable */

//Variable to change the hue
let tempColor = 0;

//Confirm function
function confirmColor() {
    r.style.setProperty('--clr-hue', tempColor);
}

//Change the hue value function
function changeColor(color) {
    tempColor = color;
}

//Change selected color text to bold --- good lord i had to brute force this divsbnu9h8jivcbds89vhuzvbdsauohbvuyhsabnvuyhsabvuhdvb
function boldText(selected){
    d.querySelector("#red").style.fontWeight = "500";
    d.querySelector("#orange").style.fontWeight = "500";
    d.querySelector("#yellow").style.fontWeight = "500";
    d.querySelector("#green").style.fontWeight = "500";
    d.querySelector("#blue").style.fontWeight = "500";
    d.querySelector("#indigo").style.fontWeight = "500";
    d.querySelector("#purple").style.fontWeight = "500";
    d.querySelector("#pink").style.fontWeight = "500";
    d.querySelector(selected).style.fontWeight = "600";
};

//Confirm button
d.querySelector('#btn').addEventListener
("click", function(){
    confirmColor();
});


//Color buttons
//Red button
d.querySelector('#red').addEventListener
("click", function(){
    changeColor('0');
    boldText('#red');});

//Orange button
d.querySelector('#orange').addEventListener
("click", function(){
    changeColor('30');
    boldText('#orange');});

//Yellow button
d.querySelector('#yellow').addEventListener
("click", function(){
    changeColor('50');
    boldText('#yellow');});

//Green button
d.querySelector('#green').addEventListener
("click", function(){
    changeColor('140');
    boldText('#green');});

//Blue button
d.querySelector('#blue').addEventListener
("click", function(){
    changeColor('210');
    boldText('#blue');});

//Indigo button
d.querySelector('#indigo').addEventListener
("click", function(){
    changeColor('250');
    boldText('#indigo');});

//Purple button
d.querySelector('#purple').addEventListener
("click", function(){
    changeColor('271');
    boldText('#purple');});

//Pink button
d.querySelector('#pink').addEventListener
("click", function(){
    changeColor('322');
    boldText('#pink');});




