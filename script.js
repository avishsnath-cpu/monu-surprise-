function openLetter() {

    const envelope = document.querySelector(".envelope");

    envelope.style.transform = "scale(1.2) rotate(10deg)";

    setTimeout(() => {
        document.body.style.opacity = "0";
        document.body.style.transition = "1s";
    },300);

    setTimeout(() => {
        window.location.href = "message.html";
    },1300);

}