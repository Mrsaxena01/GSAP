gsap.to("#page2 img",{
    width:"100%",
    duration:1,
    scrollTrigger:{
        trigger:"#page2",
        scroll:"body",
        markers:true,
        star:"top 0",
        end:"top -100%",
        scrub:2,
        pin:true
    }
})