gsap.registerPlugin(ScrollTrigger);

let figura = document.getElementsByClassName("shape-fixed");
let fmove = document.getElementsByClassName("shape-move");
let fup = document.getElementsByClassName("shape-up");

//Estado incial que se modifica al hacer scroll

gsap.set(figura, {
   rotation: 0,
   backgroundColor: "hsl(0,100%,50%)",//Tono, Saturación y Brillo 
   opacity: 1,
   borderRadius: "5%",
});

//Definir animacion a partir del scroll

gsap.to(figura,{
    rotation: 360,
    borderRadius: "50%",
    opacity: 0.3,
    backgroundColor: "hsl(360,100%,50%)",
    ease: "none",
    scrollTrigger:{ //Aqui ojo la primera aqui siempre es miniscula 
        trigger: "body", //En donde va suceder esa animación
        start: "top top",
        end: "bottom botttom",
        scrub:true
    }

});

gsap.set(fmove, {
   rotation: 0,
   x:0,
   backgroundColor: "hsl(0,100%,50%)",//Tono, Saturación y Brillo 
   opacity: 1,
   borderRadius: "5%",
});

gsap.to(fmove,{
    rotation: 360,
    x: "111vw",
    borderRadius: "50%",
    opacity: 0.3,
    backgroundColor: "hsl(360,100%,50%)",
    ease: "none",
    scrollTrigger:{ //Aqui ojo la primera aqui siempre es miniscula 
        trigger: "body", //En donde va suceder esa animación
        start: "top top",
        end: "bottom botttom",
        scrub:true
    }

});

gsap.set(fup, {
   rotation: 0,
   y:0,
   backgroundColor: "hsl(0,100%,50%)",//Tono, Saturación y Brillo 
   opacity: 1,
   borderRadius: "5%",
});

gsap.to(fup,{
    rotation: 360,
    y: "-105vh",
    borderRadius: "50%",
    opacity: 0.3,
    backgroundColor: "hsl(360,100%,50%)",
    ease: "none",
    scrollTrigger:{ //Aqui ojo la primera aqui siempre es miniscula 
        trigger: "body", //En donde va suceder esa animación
        start: "top top",
        end: "bottom botttom",
        scrub:true
    }

});