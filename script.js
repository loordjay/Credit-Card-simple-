let timeout;

const cursor = document.querySelector("#cursor");

document.addEventListener("mousemove", (e) => {
    let x = e.pageX;
    let y = e.pageY;

    // mouse cursor on mousemove 
    cursor.style.top = y + "px";
    cursor.style.left = x + "px";
    cursor.style.display = "block";

    // clear previous timeout
    clearTimeout(timeout);

    // set new timeout
    timeout = setTimeout(mouseStopped, 1000);
});

// function to hide cursor when mouse stops moving
function mouseStopped() {
    cursor.style.display = "none";
}

// cursor effects on mouseout
document.addEventListener("mouseout", () => {
    cursor.style.display = "none";
});