gsap.registerPlugin(ScrollTrigger);

//variable de la seccion 
//variable de la mascara 

let section = document.getElementById("poem-section");
let masks = document.querySelectorAll(".poem-mask");

let timeline; //variable vacia 

timeline = gsap.timeline({
    scrollTrigger: {
        trigger: section,
        start:"top top",
        end:"+=2200", //una vez que termine de sumar hasta 25oo se acaba el trigger 
        scrub:1,
        pin: true,
        markers:true
    }
});

timeline.to(masks,{
    xPercent:102,
    stagger:0.7, //delay para que no se muestren todas las lineas al mismo tiempo
    ease:"none"
})


