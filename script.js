gsap.registerPlugin(ScrollTrigger);

//variable de la seccion 
//variable de la máscara

let section = document.getElementById("poem-section");

let masks = document.querySelectorAll(".poem-mask");

let timeline;

timeline = gsap.timeline({
    scrollTrigger:{
        trigger: section,
        start: "top top",
        end: "+=.500", //una vez que termine de sumar hasta 2500 se acaba el trigger
        scrub:1,
        pin: true,
        markers: true
    }
});

timeline.to(masks,{
    xPercent:102,
    stagger: 0.8,
    ease:"none"
});