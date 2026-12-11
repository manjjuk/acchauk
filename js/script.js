function openMessage() {
    document.getElementById("messageModal").style.display = "block";
}

function closeMessage() {
    document.getElementById("messageModal").style.display = "none";
}

// click outside to close
window.onclick = function(event) {
    const modal = document.getElementById("messageModal");
    if (event.target === modal) {
        modal.style.display = "none";
    }
}

