
document.getElementById("fileInput").addEventListener("change", function(e) {
  const preview = document.getElementById("preview");
  preview.innerHTML = "";
  Array.from(e.target.files).forEach(file => {
    const url = URL.createObjectURL(file);
    if (file.type.startsWith("image/")) {
      const img = document.createElement("img");
      img.src = url;
      img.style.width = "200px";
      img.style.margin = "10px";
      preview.appendChild(img);
    } else if (file.type.startsWith("video/")) {
      const video = document.createElement("video");
      video.src = url;
      video.controls = true;
      video.style.width = "250px";
      video.style.margin = "10px";
      preview.appendChild(video);
    }
  });
});
