function scrollToSection(){
    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });
}

function sendMessage(e){
    e.preventDefault();
    document.getElementById("msg").innerText =
        "Thank you! Your message has been sent.";
}