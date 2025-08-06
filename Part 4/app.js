gsap.to("#page2 h1",{
    transform:"translateX(-68%)",
    duration:1,
    scrollTrigger:{
        trigger:"#page2",
        scroll:"body",
        start:"top 0",
        end:"top -100%",
        scrub:2,
        pin:true
    }
})