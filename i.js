gsap.from(".hero-content h1", { 
      duration: 1.5, 
      y: -50, 
      opacity: 0,
      repeat:-1, 
      ease: "power3.out" 
    });

    gsap.from(".hero-content p", { 
      duration: 1.5, 
      y: 50, 
      opacity: 0, 
      delay: 0.5,
      repeat:-1, 
      ease: "power3.out" 
    });

    gsap.from(".testimonials p",{
    opacity:0,
    x:50,
    duration:5,
    delay:2,
    scrollTrigger:".testimonials p"
    })

    gsap.from(".testimonials img",{
    opacity:0,
    x:-50,
    duration:5,
    delay:2,
    scrollTrigger:".testimonials img"
    })

    gsap.from(".testimonials h4",{
    opacity:0,
    x:50,
    duration:5,
    delay:2,
    scrollTrigger:".testimonials h4"
    })

    gsap.from(".testimonials span",{
    opacity:0,
    x:50,
    duration:5,
    delay:2,
    scrollTrigger:".testimonials span"
    })

    







