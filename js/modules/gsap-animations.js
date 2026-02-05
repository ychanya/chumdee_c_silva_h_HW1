export function gsapAnimations() {  
     
    gsap.registerPlugin(ScrollToPlugin);
    gsap.registerPlugin(SplitText);
    const intros = document.querySelectorAll(".intros");
    const scrollLinks = document.querySelectorAll(".scroll-link");
    const timeline = gsap.timeline({repeat: -1}); 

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

    intros.forEach((intro)=> {
        const split = new SplitText(intro, {type: "chars"});
        timeline
        .set(intro, {autoAlpha: 1, visibility: 'visible'})
        .from(split.chars,{
            duration: 1.5,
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

    scrollLinks.forEach(link => link.addEventListener("click", scrollLink));
}