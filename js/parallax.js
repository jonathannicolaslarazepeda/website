let bg = document.getElementById("bg");
let chara = document.getElementById("chara");
let plane = document.getElementById("plane");
let text = document.getElementById("text");

window.addEventListener('scroll', function () {
    var value = this.window.scrollY;

    bg.style.top = value * 0.7 + 'px';
    chara.style.top = value * 0.4 + 'px';
    plane.style.top = value * 0.2 + 'px';
    text.style.top = value * 1 + 'px';

})