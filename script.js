function chuyenDoi() {
    let hex = document.getElementById("hex").value;

    hex = hex.replace("#", "");

    let r = parseInt(hex.substring(0, 2), 16);
    let g = parseInt(hex.substring(2, 4), 16);
    let b = parseInt(hex.substring(4, 6), 16);

    document.getElementById("ketqua").textContent =
        `rgb(${r}, ${g}, ${b})`;
}
