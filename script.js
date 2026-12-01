const input = document.getElementById("image-input");
const canvas = document.getElementById("original");
const ctx = canvas.getContext("2d");

input.addEventListener("change", (event) => {
  const file = event.target.files[0];
  console.log(file);

  if (!file) return;

  const img = new Image();
  const url = URL.createObjectURL(file);

  img.onload = () => {
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;

    ctx.drawImage(img, 0, 0);
    URL.revokeObjectURL(url);
  };

  img.src = url;
});

const scaleInput = document.getElementById("scale-input");
const scaleButton = document.getElementById("scale-button");

const badScaledCanvas = document.getElementById("bad-scaled");
const scaledCtx = badScaledCanvas.getContext("2d");

const goodScaledCanvas = document.getElementById("good-scaled");
const goodScaledCtx = goodScaledCanvas.getContext("2d");

scaleButton.addEventListener("click", () => {
  const scale = Number(scaleInput.value);

  if (!Number.isInteger(scale) || scale < 1) return;

  const width = canvas.width;
  const height = canvas.height;

  badScaledCanvas.width = width * scale;
  badScaledCanvas.height = height * scale;

  scaledCtx.drawImage(
    canvas,
    0,
    0,
    badScaledCanvas.width,
    badScaledCanvas.height,
  );

  const imageData = ctx.getImageData(0, 0, width, height);
  const pixels = imageData.data;

  goodScaledCanvas.width = width * scale;
  goodScaledCanvas.height = height * scale;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = (y * width + x) * 4;

      const r = pixels[index];
      const g = pixels[index + 1];
      const b = pixels[index + 2];
      const a = pixels[index + 3];

      goodScaledCtx.fillStyle = `rgba(${r}, ${g}, ${b}, ${a / 255})`;

      goodScaledCtx.fillRect(x * scale, y * scale, scale, scale);
    }
  }
});
