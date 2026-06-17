function toggleHidden() {

    const box =
        document.getElementById("hidden-box");

    if (box.style.display === "none") {
        box.style.display = "block";
    }
    else {
        box.style.display = "none";
    }
}