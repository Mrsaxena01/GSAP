gsap.to('#box',{
    x:600,
    duration:.3,
    delay:1,
    backgroundColor:"blue",
    rotate:500,
    repeat:-1,
    yoyo:true
})

const box = document.getElementById("box");

box.addEventListener("mousemove", ()=>{
    box.style.cursor = 'pointer';
})