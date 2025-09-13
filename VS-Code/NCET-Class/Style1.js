changeFunc = () => {
    const paragraph = document.getElementById('text');
    paragraph.textContent = 'Text has been changed';
    paragraph.onmouseover = () => {
      paragraph.textContent = 'Text changed on hover';
    };
}


 
let clicked = false;
 
function changeText () {
  const para = document.getElementById("hoverText");
  para.innerHTML = "Text changed by button!";
  para.style.color = "blue";
  clicked = true;
}
 
function resetText() {
  const para = document.getElementById("hoverText");
  para.innerHTML = "Initial Text";
  para.style.color = "black";
  clicked = false;
}
window.onload = function () {
  const para = document.getElementById("hoverText");
 
  para.onmouseover = function () {
    if (clicked) {
      this.innerHTML = "You hovered after clicking!";
      this.style.color = "green";
    }
  };
};
 