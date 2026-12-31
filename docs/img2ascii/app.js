"use strict";
const $ = (id) => document.getElementById(id);
function example() {
  const a = document.createElement("canvas");
  a.width = 600;
  a.height = 490;
  const p = a.getContext("2d");
  function path(d, color) {
    p.fillStyle = color;
    p.fill(new Path2D(d));
  }
  p.fillStyle = "#111120";
  p.fillRect(0, 0, 600, 490);
  path(
    "M96 205 Q80 80 114 29 Q130 14 212 101 Q300 78 388 101 Q477 14 486 29 Q520 88 504 205 C620 542 -20 542 96 205Z",
    "#fff3d8",
  );
  path("M112 178L130 65L196 118Z M488 178L470 65L404 118Z", "#aa6270");
  path(
    "M240 98L264 155L276 92L301 172L325 92L337 155L360 98Q300 80 240 98 M86 259L142 279L85 290 M514 259L458 279L515 290",
    "#987154",
  );
  p.strokeStyle = "#25162c";
  p.lineCap = "round";
  p.lineWidth = 17;
  p.stroke(
    new Path2D(
      "M163 252Q198 193 239 251 M361 251Q402 193 437 252 M247 316Q273 350 300 307Q327 350 353 316",
    ),
  );
  path("M272 284Q300 273 328 284Q300 340 272 284", "#25162c");
  p.strokeStyle = "#ffb290";
  p.lineWidth = 22;
  p.stroke(new Path2D("M161 293L192 293M408 293H439"));
  p.strokeStyle = "#a79ab9";
  p.lineWidth = 9;
  p.stroke(
    new Path2D(
      "M24 285L135 309M28 351L141 332M576 285L465 309M572 351L459 332",
    ),
  );
  return a;
}
let source = example(),
  fileName = null,
  text = "",
  seq = 0;
const sample = document.createElement("canvas"),
  ctx = sample.getContext("2d", { willReadFrequently: true });
const dst = $("result"),
  g = dst.getContext("2d");
let lastInfo = null;
function renderLabels() {
  const en = ToolsLang.code === "en";
  $("dimensions").textContent =
    $("columns").textContent +
    (en ? " columns × " : " cột × ") +
    sample.height +
    (en ? " rows" : " dòng");
  $("message").textContent =
    lastInfo === null
      ? (fileName ?? ToolsLang.t("Mèo mẫu")) +
        " · " +
        source.width +
        " × " +
        source.height +
        " px"
      : ToolsLang.t(lastInfo);
}
window.addEventListener("tools-language", renderLabels);
function info(msg, error = false) {
  lastInfo = msg;
  renderLabels();
  $("message").className = error ? "error" : "";
}
function draw() {
  $("manual").hidden = true;
  const requested = +$("width").value,
    contrast = +$("contrast").value / 100;
  const custom = $("chars").value === "custom";
  $("customRow").hidden = !custom;
  const ramp = Array.from(custom ? $("custom").value : $("chars").value);
  const valid = new Set(ramp).size >= 2;
  for (const k of ["copy", "png", "txt"]) $(k).disabled = !valid;
  if (!valid) {
    info("Cần ít nhất hai ký tự khác nhau.", true);
    return;
  }
  const color = $("color").value,
    light = color === "#211f3b",
    bg = light ? "#ffffff" : "#252343";
  const aspect = source.height / source.width;
  const cols = Math.max(
      1,
      Math.min(requested, Math.floor((640 * 16) / (aspect * 10))),
    ),
    rows = Math.min(640, Math.max(1, Math.round((cols * aspect * 10) / 16)));
  $("columns").textContent = cols;
  $("level").textContent = Math.round(contrast * 100) + "%";
  sample.width = cols;
  sample.height = rows;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, cols, rows);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, 0, 0, cols, rows);
  const pixels = ctx.getImageData(0, 0, cols, rows).data;
  const pad = 20;
  dst.width = cols * 10 + 2 * pad;
  dst.height = rows * 16 + 2 * pad;
  $("paper").style.background = bg;
  g.fillStyle = bg;
  g.fillRect(0, 0, dst.width, dst.height);
  g.font = "16px monospace";
  g.textAlign = "center";
  g.textBaseline = "middle";
  let lines = [];
  for (let y = 0; y < rows; y++) {
    let line = "";
    for (let x = 0; x < cols; x++) {
      const i = 4 * (y * cols + x),
        r = pixels[i],
        green = pixels[i + 1],
        b = pixels[i + 2];
      let l =
        ((0.2126 * r + 0.7152 * green + 0.0722 * b) / 255 - 0.5) * contrast +
        0.5;
      if ($("invert").checked !== light) l = 1 - l;
      const char =
        ramp[Math.round(Math.max(0, Math.min(1, l)) * (ramp.length - 1))];
      line += char;
      if (char === " ") continue;
      g.fillStyle =
        color === "original"
          ? "rgb(" +
            [r, green, b].map((c) => Math.round(65 + 0.74 * c)).join(",") +
            ")"
          : color;
      g.fillText(char, pad + x * 10 + 5, pad + y * 16 + 8, 10);
    }
    lines.push(line);
  }
  text = lines.join("\n");
  const t = $("thumbnail"),
    tc = t.getContext("2d"),
    k = Math.min(t.width / source.width, t.height / source.height);
  tc.clearRect(0, 0, t.width, t.height);
  tc.drawImage(
    source,
    (t.width - source.width * k) / 2,
    (t.height - source.height * k) / 2,
    source.width * k,
    source.height * k,
  );
  info(null);
}
async function read(file) {
  if (!file) return;
  const id = ++seq;
  if (
    file.size > 20 * 1024 * 1024 ||
    !["image/png", "image/jpeg", "image/webp", "image/gif"].includes(file.type)
  ) {
    info("Hãy chọn PNG, JPG, WebP hoặc GIF tối đa 20 MB.", true);
    return;
  }
  try {
    const img = await createImageBitmap(file);
    if (id !== seq) {
      img.close();
      return;
    }
    if (img.width * img.height > 64000000) {
      img.close();
      throw Error();
    }
    source.close?.();
    source = img;
    fileName = file.name;
    draw();
  } catch {
    info("Không đọc được ảnh. Thử ảnh khác dưới 64 megapixel.", true);
  }
}
$("file").onchange = (e) => {
  read(e.target.files[0]);
  e.target.value = "";
};
$("drop").ondragover = (e) => {
  e.preventDefault();
  $("drop").classList.add("over");
};
$("drop").ondragleave = () => $("drop").classList.remove("over");
$("drop").ondrop = (e) => {
  e.preventDefault();
  $("drop").classList.remove("over");
  read(e.dataTransfer.files[0]);
};
document.addEventListener("paste", (e) => {
  if (e.clipboardData.files.length) read(e.clipboardData.files[0]);
});
let frame;
for (const key of ["width", "contrast", "chars", "custom", "color", "invert"])
  $(key).oninput = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(draw);
  };
$("reset").onclick = () => {
  for (const id of ["width", "contrast", "custom"])
    $(id).value = $(id).defaultValue;
  $("color").selectedIndex = $("chars").selectedIndex = 0;
  $("invert").checked = false;
  draw();
};
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(text);
    info("Đã sao chép. Dán vào trình soạn thảo dùng phông monospace.");
  } catch {
    $("manual").hidden = false;
    $("manual").value = text;
    $("manual").select();
    info("Nhấn Ctrl+C hoặc Cmd+C để sao chép.");
  }
};
function download(blob, ext) {
  if (!blob) return info("Không thể xuất ảnh. Hãy giảm số cột.", true);
  const a = document.createElement("a");
  a.download = "img2ascii." + ext;
  a.href = URL.createObjectURL(blob);
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
$("png").onclick = () => dst.toBlob((blob) => download(blob, "png"));
$("txt").onclick = () =>
  download(new Blob([text], { type: "text/plain;charset=utf-8" }), "txt");
draw();
