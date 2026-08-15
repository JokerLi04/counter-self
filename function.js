var a = window.document.getElementById("show_screem");
var stepNode = window.document.getElementById("step");

function add() {
  var x = Number(a.value),
    step = Number(stepNode.value);
  x = x + step;
  a.value = x;
}

function substract() {
  var x = Number(a.value),
    step = Number(stepNode.value);
  x = x - step;
  a.value = x;
}

function step_reset() {
  stepNode.value = 1;
}

function screem_reset() {
  a.value = 0;
}
