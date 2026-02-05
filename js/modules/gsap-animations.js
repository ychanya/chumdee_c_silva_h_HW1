export function gsapAnimations() {  
     
    gsap.registerPlugin(ScrollToPlugin);
    gsap.registerPlugin(SplitText);

    const intros = document.querySelectorAll(".intros");
    const scrollLinks = document.querySelectorAll(".scroll-link");
    const timeline = gsap.timeline({repeat: -1}); 

    // Scroll Smooth Animaton
    function scrollLink(event) { 
        event.preventDefault(); 
        // console.log(event.currentTarget.hash)
        gsap.to(window, {
            duration: 1.5, 
            scrollTo: {
                y: event.currentTarget.hash, 
                offsetY: 130
            },
            ease: "power3.inOut"
        });
    }

    // Split Text Animation
    intros.forEach((intro)=> {
        const split = new SplitText(intro, {type: "lines"});
        timeline
        .set(intro, {autoAlpha: 1, visibility: "visible"})
        .from(split.lines,{
            duration: 2,
            autoAlpha: 0,
            stagger: {each: 0.05}
        })
        .to(intro, {
            autoAlpha: 0,
            visibility: "hidden",
            duration: 0.3,
            delay: 0.5
        })
    })

    // I’m practicing GSAP animation sequence with onComplete
    gsap.from("#text",{
        duration: 1.5,
        autoAlpha: 0,
        onComplete: exploreBtn 
    });

    function exploreBtn(){
        // console.log("Explore btn called");
        gsap.from("#exploreBtn", {
            duration: .5,
            autoAlpha: 0,
            onComplete: floating
        });
    }

    function floating() {
        // console.log("Floating called");
        gsap.to("#exploreBtn", {
            duration: 1.5,
            y: 10,
            repeat: -1,
            yoyo: true,
            ease: "power2.inOut"
        });
    }   

    scrollLinks.forEach(link => link.addEventListener("click", scrollLink));
}