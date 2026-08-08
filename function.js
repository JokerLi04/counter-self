var a = window.document.getElementById("show_screem");
var stepNode = window.document.getElementById("step");

function add() {
  var x = Number(a.value),
    step = Number(stepNode.value);
  x = (x * 100000000000000 + step * 100000000000000) / 100000000000000;
  a.value = x;
}

function substract() {
  var x = Number(a.value),
    step = Number(stepNode.value);
  x = (x * 100000000000000 - step * 100000000000000) / 100000000000000;
  a.value = x;
}

function step_reset() {
  stepNode.value = 1;
}

function screem_reset() {
  a.value = 0;
}
