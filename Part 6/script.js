var all = document.querySelector("#page2 h1");

var allH1 = all.textContent

var splitedText = allH1.split("");

// console.log(splitedText)

var clutter = "";


splitedText.forEach((elem)=>{
    clutter += `<span>${elem}</span>`
})

// console.log(all.textContent)

gsap.to("#page2 h1" ,{
    color:'red',
    delay:1,
    stagger:true,
    yoyo:true
})

all.innerHTML = clutter

