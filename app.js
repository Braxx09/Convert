// PNG → JPG
function convertPngToJpg() {
    let file = document.getElementById("pngToJpgInput").files[0];
    if (!file) return alert("Choisis une image PNG.");

    let reader = new FileReader();
    reader.onload = e => {
        let img = new Image();
        img.src = e.target.result;

        img.onload = () => {
            let canvas = document.createElement("canvas");
            canvas.width = img.width;
            canvas.height = img.height;

            let ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0);

            let jpgUrl = canvas.toDataURL("image/jpeg", 1);

            let link = document.getElementById("pngToJpgDownload");
            link.href = jpgUrl;
            link.download = "converted.jpg";
            link.style.display = "block";
        };
    };
    reader.readAsDataURL(file);
}

// JPG → PNG
function convertJpgToPng() {
    let file = document.getElementById("jpgToPngInput").files[0];
    if (!file) return alert("Choisis une image JPG.");

    let reader = new FileReader();
    reader.onload = e => {
        let img = new Image();
        img.src = e.target.result;

        img.onload = () => {
            let canvas = document.createElement("canvas");
            canvas.width = img.width;
            canvas.height = img.height;

            let ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0);

            let pngUrl = canvas.toDataURL("image/png");

            let link = document.getElementById("jpgToPngDownload");
            link.href = pngUrl;
            link.download = "converted.png";
            link.style.display = "block";
        };
    };
    reader.readAsDataURL(file);
}

// Compression
function compressImage() {
    let file = document.getElementById("compressInput").files[0];
    let quality = document.getElementById("qualityRange").value;

    if (!file) return alert("Choisis une image.");

    let reader = new FileReader();
    reader.onload = e => {
        let img = new Image();
        img.src = e.target.result;

        img.onload = () => {
            let canvas = document.createElement("canvas");
            canvas.width = img.width;
            canvas.height = img.height;

            let ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0);

            let url = canvas.toDataURL("image/jpeg", quality);

            let link = document.getElementById("compressDownload");
            link.href = url;
            link.download = "compressed.jpg";
            link.style.display = "block";
        };
    };
    reader.readAsDataURL(file);
}

// Redimensionnement
function resizeImage() {
    let file = document.getElementById("resizeInput").files[0];
    let w = parseInt(document.getElementById("widthInput").value);
    let h = parseInt(document.getElementById("heightInput").value);

    if (!file) return alert("Choisis une image.");
    if (!w || !h) return alert("Entre une largeur et une hauteur.");

    let reader = new FileReader();
    reader.onload = e => {
        let img = new Image();
        img.src = e.target.result;

        img.onload = () => {
            let canvas = document.createElement("canvas");
            canvas.width = w;
            canvas.height = h;

            let ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, w, h);

            let url = canvas.toDataURL("image/jpeg", 1);

            let link = document.getElementById("resizeDownload");
            link.href = url;
            link.download = "resized.jpg";
            link.style.display = "block";
        };
    };
    reader.readAsDataURL(file);
}
