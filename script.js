var timeout;

const scroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,
});


function mousekomovekro(xscale, yscale) {
  window.addEventListener("mousemove", function (move) {
    document.querySelector("#mousemover").style.transform = `translate(${move.clientX}px,${move.clientY}px)  scale(${xscale},${yscale})`;
  })
}

function firstpageanim() {
  var t1 = gsap.timeline();

  t1.from("#navbar", {
    y: '-10',
    opacity: 0,
    duration: 1.5,
    ease: Expo.easeInOut
  })
    .to(".boundingelm", {
      y: 0,
      ease: Expo.easeInOut,
      duration: 2,
      delay: -1,
      stagger: .2
    })
    .from("#hero-footer", {
      y: -10,
      opacity: 0,
      duration: 1.5,
      delay: -1,
      ease: Expo.easeInOut,
    })
}



function cirlcebounding() {
  var xscale = 1;
  var yscale = 1;

  var xprev = 0;
  var yprev = 0;

  window.addEventListener("mousemove", function (movee) {
    clearTimeout(timeout);

    xscale = gsap.utils.clamp(.8, 1.2, movee.clientX - xprev);
    yscale = gsap.utils.clamp(.8, 1.2, movee.clientY - yprev);

    xprev = movee.clientX;
    yprev = movee.clientY;

    mousekomovekro(xscale, yscale);

    timeout = setTimeout(() => {
      document.querySelector("#mousemover").style.transform = `translate(${movee.clientX}px,${movee.clientY}px)  scale(1,1)`;
    }, 100);
  });
};

cirlcebounding();
mousekomovekro();
firstpageanim();

document.querySelectorAll(".elements").forEach(function (elem) {
  var rotate = 0;
  var diffrot = 0;

  elem.addEventListener("mousemove", function (dets) {
    var diff = dets.clientY - elem.getBoundingClientRect().top;
    diffrot = dets.clientX - rotate;
    rotate = dets.clientX;

    gsap.to(elem.querySelector("img"), {
      opacity: 1,
      ease: Power3,
      top: diff,
      left: dets.clientX - elem.getBoundingClientRect().left,
      rotation: gsap.utils.clamp(-20, 20, diffrot * 0.5),
    });
  });

  elem.addEventListener("mouseleave", function () {
    gsap.to(elem.querySelector("img"), {
      opacity: 0,
      ease: Power3,
      duration: 0.5,
    });
  });

});

