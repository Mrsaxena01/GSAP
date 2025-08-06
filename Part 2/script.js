var tl = gsap.timeline();

tl.from("h3",{
    y:-50,
    delay:0.2,
    stagger:0.2,
    opacity:0
})

tl.from("h1",{
    x:-500,
    stagger:0.2,
    opacity:0
})

tl.from("img",{
    x:100,
    rotate:40,
    stagger:0.25,
    delay:0.25,
    opacity:0
})