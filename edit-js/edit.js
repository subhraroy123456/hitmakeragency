// Create a media query
const mediaQuery = window.matchMedia("(min-width: 768px)");

// Function to handle changes
function handleTabletChange(e) {
  if (e.matches) {
    document.addEventListener("DOMContentLoaded", (e) => {
      const lenis = new Lenis({
        duration: 3, // how long the easing takes (seconds)
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // custom easing (example)
        smooth: true, // enable smoothing
        smoothTouch: false, // whether to smooth touch (phones)
        wheelMultiplier: 1, // wheel speed multiplier
        direction: "vertical", // 'vertical' or 'horizontal'
        // anchors: true // see anchor block below for more control
      });

      // RAF loop — must call lenis.raf every frame (time in ms)
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      // const cubeWrapper = document.getElementById("cube-wrapper");
      // const root = document.documentElement;

      // let targetX = window.innerWidth / 1;
      // let targetY = window.innerHeight / 1;
      // let currentX = targetX;
      // let currentY = targetY;

      // const offsetX = parseInt(
      //   getComputedStyle(root).getPropertyValue("--offset-x")
      // );
      // const offsetY = parseInt(
      //   getComputedStyle(root).getPropertyValue("--offset-y")
      // );
      // const ease = parseFloat(
      //   getComputedStyle(root).getPropertyValue("--ease")
      // );

      // // Track mouse
      // window.addEventListener("mousemove", (e) => {
      //   targetX = e.clientX + offsetX;
      //   targetY = e.clientY + offsetY;
      // });

      // // Smooth trailing effect
      // function animate() {
      //   currentX += (targetX - currentX) * ease;
      //   currentY += (targetY - currentY) * ease;

      //   cubeWrapper.style.transform = `translate(${currentX}px, ${currentY}px)`;

      //   requestAnimationFrame(animate);
      // }
      // animate();

      const cubeWrapper = document.getElementById("cube-wrapper");
      const root = document.documentElement;
      const cards = document.querySelectorAll(".other-project-content");

      let targetX = window.innerWidth / 2;
      let targetY = window.innerHeight / 2;
      let currentX = targetX;
      let currentY = targetY;

      const offsetX = parseInt(
        getComputedStyle(root).getPropertyValue("--offset-x")
      );
      const offsetY = parseInt(
        getComputedStyle(root).getPropertyValue("--offset-y")
      );
      const ease = parseFloat(
        getComputedStyle(root).getPropertyValue("--ease")
      );

      // Track mouse
      window.addEventListener("mousemove", (e) => {
        targetX = e.clientX + offsetX;
        targetY = e.clientY + offsetY;
      });

      // Hover state on cards
      cards.forEach((card) => {
        card.addEventListener("mouseenter", () => {
          cubeWrapper.classList.add("active");
        });
        card.addEventListener("mouseleave", () => {
          cubeWrapper.classList.remove("active");
        });
      });

      // Smooth trailing effect
      function animate() {
        currentX += (targetX - currentX) * ease;
        currentY += (targetY - currentY) * ease;
        cubeWrapper.style.left = currentX + "px";
        cubeWrapper.style.top = currentY + "px";
        requestAnimationFrame(animate);
      }
      animate();

      gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
      const sections = document.querySelectorAll(".section");
      const navLinks = document.querySelectorAll(".nav-link");
      const navContainer = document.querySelector(".nav-container");
      const navBg = document.querySelector(".nav-active-bg");

      const fadeDistance = window.innerHeight * 1.1;
      const fadeDistance2 = window.innerHeight * 0.7;
      const fadeDistance3 = window.innerHeight * 1;
      const fadeDistance4 = window.innerHeight * 0.5;

      gsap.to(".logo img", {
        width: "110px",
        scrollTrigger: {
          trigger: ".header-lg", // scroll based on page
          start: "top top", // when top hits top
          end: "bottom -100%", // until bottom reaches top
          scrub: true, // smooth scrubbing
        },
      });
      // Pin only section 2
      ScrollTrigger.create({
        trigger: ".section2",
        start: "top top",
        end: () => `+=${window.innerHeight}`,
        pin: true,
        pinSpacing: false,
        scrub: false,
      });

      ScrollTrigger.create({
        trigger: ".section4",
        start: "top top",
        end: () => `+=${window.innerHeight}`,
        pin: true,
        pinSpacing: false,
        scrub: false,
      });

      ScrollTrigger.create({
        trigger: ".recent-work-heading-sec",
        start: "top top",
        // end: () => `+=${window.innerHeight}`,
        endTrigger: ".cube-section4", // use section3 as reference
        end: "top -50%",
        pin: true,
        pinSpacing: false,
        scrub: false,
      });

      // Pin only section 3
      ScrollTrigger.create({
        trigger: ".section3",
        start: "top top",
        endTrigger: ".join-team-btn", // use section3 as reference
        end: "top 50%",
        pin: true,
        pinSpacing: false,
        scrub: false,
      });

      ScrollTrigger.create({
        trigger: ".cube-section4",
        start: "top top",
        endTrigger: ".key-metrics", // use section3 as reference
        end: "top 50%",
        pin: true,
        pinSpacing: false,
        scrub: false,
      });

      ScrollTrigger.create({
        trigger: ".section5",
        start: "top top",
        endTrigger: ".section6", // use section3 as reference
        end: "top 50%",
        pin: true,
        pinSpacing: false,
        scrub: false,
      });

      // Fade out ONLY the second section text slowly
      gsap.to(".section2 .section-text", {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".section3",
          start: "top bottom",
          end: () => `+=${fadeDistance}`,
          scrub: true,
        },
      });

      gsap.to(".cube-section4 .cube4", {
        rotationX: 360,
        ease: "none",
        scrollTrigger: {
          trigger: ".key-metrics",
          start: "top bottom",
          end: () => `+=${fadeDistance3}`,
          scrub: true,
        },
      });

      gsap.to(".section4 .section-text", {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".section5",
          start: "top bottom",
          end: () => `+=${fadeDistance}`,
          scrub: true,
        },
      });
      gsap.to(".recent-work-heading-sec .recent-work-txt", {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".key-metrics",
          start: "top bottom",
          end: () => `+=${fadeDistance4}`,
          scrub: true,
        },
      });

      // Text changer timeline
      const texts = document.querySelectorAll(".text-changer div");

      gsap
        .timeline({
          scrollTrigger: {
            trigger: "#project",
            start: "top top",
            end: "+=200%", // enough scroll for 3 texts
            scrub: true,
            pin: true,
          },
        })

        .to(texts[0], { opacity: 1, duration: 1 })
        .to(texts[0], { opacity: 0, duration: 1 }, "+=1")
        .to(texts[1], { opacity: 1, duration: 1 });

      // .to(texts[2], { opacity: 1, duration: 1 });

      // Paragraph fade-in across entire section scroll
      gsap.to(".project-wrapp", {
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "#project",
          start: "top top",
          end: () => "+=" + window.innerHeight * 3, // fade over 3 viewport heights
          scrub: true,
        },
      });

      // ---------- collect ScrollTrigger start positions ----------
      // array that will hold numeric start positions (px)
      const sectionStarts = new Array(sections.length).fill(0);

      // create a lightweight ScrollTrigger per section that stores its numeric start on refresh
      sections.forEach((section, i) => {
        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          onRefresh(self) {
            // self.start is numeric pixel value when refreshed
            sectionStarts[i] = self.start;
          },
        });
      });

      // force initial refresh to populate values
      ScrollTrigger.refresh();

      function moveNavBg(index) {
        const link = navLinks[index] || navLinks[0];
        const containerRect = navContainer.getBoundingClientRect();
        const linkRect = link.getBoundingClientRect();
        navBg.style.width = linkRect.width + "px";
        navBg.style.height = linkRect.height + "px";
        // translate relative to container
        navBg.style.transform = `translateX(${
          linkRect.left - containerRect.left
        }px)`;
      }

      // initial position
      moveNavBg(0);

      sections.forEach((section, index) => {
        ScrollTrigger.create({
          trigger: section,
          start: "top center",
          end: "bottom center",
          onEnter: () => moveNavBg(index),
          onEnterBack: () => moveNavBg(index),
        });
      });

      navLinks.forEach((link, i) => {
        link.addEventListener("click", (e) => {
          e.preventDefault();

          ScrollTrigger.refresh();

          const navHeight = document.querySelector("nav").offsetHeight || 0;

          let targetPos = sectionStarts[i];
          if (typeof targetPos === "undefined" || targetPos === null) {
            const rect = sections[i].getBoundingClientRect();
            targetPos = window.pageYOffset + rect.top;
          }

          const finalPos = Math.max(0, targetPos - navHeight);

          gsap.to(window, {
            duration: 0.9,
            scrollTo: finalPos,
            ease: "power2.inOut",
          });
        });
      });

      // refresh positions on resize (and reposition nav bg)
      window.addEventListener("resize", () => {
        ScrollTrigger.refresh();
        // slightly delay moving nav bg until layout stabilizes
        requestAnimationFrame(() => {
          // find currently centered section and move nav bg
          const activeIndex = Array.from(sections).findIndex((s) => {
            const r = s.getBoundingClientRect();
            return (
              r.top <= window.innerHeight / 2 &&
              r.bottom >= window.innerHeight / 2
            );
          });
          moveNavBg(activeIndex >= 0 ? activeIndex : 0);
        });
      });
    });
  }
}

// Initial check
handleTabletChange(mediaQuery);

// Listen for changes
mediaQuery.addEventListener("change", handleTabletChange);

document.addEventListener("DOMContentLoaded", (e) => {
  var swiperTesti = new Swiper(".swiper-testimonials", {
    loop: true,
    spaceBetween: 30,
    slidesPerView: 1,
    loop: true,
    // autoplay: {
    //   delay: 1500,
    // },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    speed: 2000,
  });
  var clientSlide1 = new Swiper(".swiper-projectt1", {
    spaceBetween: 0,
    //slidesPerView: 9,
    loop: true,
    direction: "horizontal",
    autoplay: {
      delay: 0,
    },
    speed: 3000,
    breakpoints: {
      300: {
        slidesPerView: 2,
      },
      400: {
        slidesPerView: 3,
      },
      // when window width is >= 480px
      480: {
        slidesPerView: 3,
      },
      575: {
        slidesPerView: 3,
      },
      768: {
        slidesPerView: 4,
      },
      992: {
        slidesPerView: 4,
      },
      1024: {
        slidesPerView: 4,
      },
      1199: {
        slidesPerView: 4,
      },
      1400: {
        slidesPerView: 5,
      },
    },
  });

  var clientSlide2 = new Swiper(".swiper-projectt2", {
    spaceBetween: 0,
    slidesPerView: 9,
    loop: true,
    autoplay: {
      delay: 80,
      reverseDirection: true,
    },
    speed: 6000,
    breakpoints: {
      300: {
        slidesPerView: 2,
      },
      400: {
        slidesPerView: 3,
      },
      // when window width is >= 480px
      480: {
        slidesPerView: 3,
      },
      575: {
        slidesPerView: 3,
      },
      768: {
        slidesPerView: 4,
      },
      992: {
        slidesPerView: 4,
      },
      1024: {
        slidesPerView: 4,
      },
      1199: {
        slidesPerView: 4,
      },
      1400: {
        slidesPerView: 5,
      },
    },
  });

  var cubeSlide = new Swiper(".swiper-cube-slider", {
    spaceBetween: 0,
    slidesPerView: 1,
    loop: true,
    autoplay: {
      delay: 1500,
    },
    speed: 1000,
  });

  const track = document.getElementById("marqueeTrack");
  const items = track.children;

  // duplicate items until width > viewport (for continuous scroll)
  const totalWidth = track.scrollWidth;
  let cloneCount = Math.ceil(window.innerWidth / totalWidth) + 2;
  for (let i = 0; i < cloneCount; i++) {
    [...items].forEach((el) => track.appendChild(el.cloneNode(true)));
  }

  let distance = track.scrollWidth / 2; // half is enough to cover one loop

  gsap.to(track, {
    x: `-=${distance}`,
    duration: 950, // speed (smaller = faster)
    ease: "none",
    repeat: -1,
    modifiers: {
      x: gsap.utils.unitize((x) => parseFloat(x) % distance), // wrap seamlessly
    },
  });

  const menuBtn = document.getElementById("menuBtn");
  menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("active");
  });

  const headerLis = document.querySelectorAll(".header-sm li");
  const menuBtn2 = document.querySelector(".menu-btn");
  headerLis.forEach((li) => {
    li.addEventListener("click", (e) => {
      $(".nav-wrapper").slideToggle(300);
      menuBtn2.classList.remove("active");
    });
  });
});

$(document).ready(function () {
  $(".menu-btn").click(function () {
    $(".nav-wrapper").slideToggle(300);
  });
});

// Create a media query
const mq = window.matchMedia("(max-width: 767px)");

// Function to run based on match
function handleWidthChange(e) {
  if (e.matches) {
    gsap.registerPlugin(ScrollTrigger);
    const cube = document.querySelector(".cube-section4 .cube4");

    gsap.to(cube, {
      rotationX: 360,
      scrollTrigger: {
        trigger: ".cube-section4",
        start: "top top",
        end: "+=2000",
        scrub: true,
        pin: true,
        anticipatePin: 1,
      },
    });
  } else {
    // Code for screens above 767px
    console.log("Screen is 768px or wider");
  }
}

// Run on load
handleWidthChange(mq);

// Run on resize
mq.addEventListener("change", handleWidthChange);

$(document).ready(function () {
  $(".key-metrics-content span").counterUp({
    delay: 1,
    time: 700,
  });
});

// Wait until all images inside a container are loaded
function waitForImages(container) {
  const imgs = Array.from(container.querySelectorAll("img"));
  if (!imgs.length) return Promise.resolve();
  return Promise.all(
    imgs.map((img) => {
      return img.complete && img.naturalWidth !== 0
        ? Promise.resolve()
        : new Promise((res) => {
            img.onload = img.onerror = res;
          });
    })
  );
}

// Initialize a marquee timeline for an element node
// direction: "left" means content moves left (right→left visual)
//            "right" means content moves right (left→right visual)
function initMarquee(el, direction = "left", duration = 40) {
  // duplicate content once for seamless loop
  el.innerHTML = el.innerHTML + el.innerHTML;

  // measure half-width (one set)
  const distance = el.scrollWidth / 2;

  if (direction === "right") {
    // start shifted left by one set, animate to 0 (moves content right)
    gsap.set(el, { x: -distance });
    return gsap.to(el, {
      x: 0,
      duration: duration,
      ease: "linear",
      repeat: -1,
    });
  } else {
    // start at 0, animate to negative distance (moves content left)
    return gsap.to(el, {
      x: -distance,
      duration: duration,
      ease: "linear",
      repeat: -1,
    });
  }
}

// Pause/resume timeline when hovering any image inside the given marquee element
// function addHoverPause(el, tl) {
//   el.querySelectorAll(".cardd img").forEach((img) => {
//     img.addEventListener("pointerenter", () => tl.pause());
//     img.addEventListener("pointerleave", () => tl.resume());
//     // touch support (simple)
//     img.addEventListener("touchstart", () => tl.pause(), { passive: true });
//     img.addEventListener("touchend", () => tl.resume(), { passive: true });
//   });
// }

document.addEventListener("DOMContentLoaded", () => {
  const m1 = document.querySelector(".marquee1");
  const m2 = document.querySelector(".marquee2");

  // wait for both marquees' images to load before measuring & starting animations
  Promise.all([waitForImages(m1), waitForImages(m2)]).then(() => {
    const tl1 = initMarquee(m1, "left", 60); // top row: right → left
    const tl2 = initMarquee(m2, "right", 60); // bottom row: left → right

    addHoverPause(m1, tl1); // pauses only the top row when hovered
    addHoverPause(m2, tl2); // pauses only the bottom row when hovered
  });
});
