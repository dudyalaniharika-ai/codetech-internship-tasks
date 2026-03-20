let progress = 0;

function increaseProgress() {
    progress += 20;
    if (progress > 100) progress = 100;

    document.getElementById("progress").style.width = progress + "%";
}