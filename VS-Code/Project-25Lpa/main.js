const Loader = document.getElementById('Preloader')
window.addEventListener('load', function(){
    setTimeout(function() {
        Loader.style.display = 'none';
    }, 6000); 
})
    
const circleElement = document.querySelector('.circle')
const mouse = {x:0 , y:0};
const prevMouse = {x:0 , y:0};
const circle = {x:0 , y:0};
let currentScale = 0;
let currentAngle = 0;


window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});
const speed = 0.15;

const tick = () =>{
    circle.x += (mouse.x - circle.x) * speed;
    circle.y += (mouse.y - circle.y) * speed;
    const translateTransform = `translate(${circle.x}px , ${circle.y}px)`;

    const deltaMouseX = mouse.x - prevMouse.x;
    const deltaMouseY = mouse.y - prevMouse.y;

    prevMouse.x = mouse.x;
    prevMouse.y = mouse.y;

    const mouseVelocity = Math.min(Math.sqrt(deltaMouseX**2 + deltaMouseY**2) * 4, 150);
    const scaleValue = (mouseVelocity/150) * 0.5;

    currentScale += (scaleValue - currentScale) * speed;

    const angle = Math.atan2(deltaMouseX , deltaMouseY)* 180 / Math.PI;
    if(mouseVelocity > 20) currentAngle = angle;
    const rotateTransform = `rotate(${currentAngle}deg)`;

    const scaleTransformation = `scale(${1+currentScale} , ${1-currentScale})`
    
    circleElement.style.transform = `${translateTransform} ${rotateTransform} ${scaleTransformation}`;
    window.requestAnimationFrame(tick);
};
tick();



