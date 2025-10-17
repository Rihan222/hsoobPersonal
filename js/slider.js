const links = document.querySelectorAll(".itemLinks");
const description = document.querySelectorAll("#descriptionContainer .descriptipn");
links.forEach((link) => {
    link.addEventListener("click", (e) => {
        links.forEach((l) => l.classList.remove("active"));
        const clickedlink = e.currentTarget;
        const position = clickedlink.getAttribute("data-pos");
        const translate = `translate3d(${position * -25}%,0,0)`;
        document.querySelector("#wrapper").style.transform = translate;
        clickedlink.classList.add("active");


        description.forEach((desc) => desc.style.display = "none");
        const activeDesc = document.querySelector(`#descriptionContainer .descriptipn[data-pos="${position}"]`)
        if (activeDesc) {
            activeDesc.style.display = "block"
        }
    })
})
if (links.length > 0) {
    links[0].classList.add("active")
}
if (description.length > 0) {
    description.forEach(desc => desc.style.display = "none");
    description[0].style.display = "block";
}