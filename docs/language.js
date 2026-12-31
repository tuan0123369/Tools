(() => {
  const en = {
    "Tất cả": "All tools",
    "Tạo mã QR vẽ tay hoặc biến một bức ảnh thành tranh ký tự.":
      "Create a hand-drawn QR code or turn a photo into ASCII art.",
    "Dán đường link, chọn hình vẽ và tải mã QR dạng PNG.":
      "Paste a link, choose a doodle and download your QR code as a PNG.",
    "Chuyển ảnh thành tranh ký tự, sao chép hoặc tải TXT và PNG.":
      "Turn a photo into ASCII art. Copy it or save it as TXT or PNG.",
    "Dữ liệu được xử lý trên thiết bị của bạn.":
      "Your data is processed on your device.",
    "Biến ảnh thành tranh ký tự. Ảnh được xử lý ngay trên thiết bị của bạn.":
      "Turn an image into ASCII art. Your image stays on your device.",
    "Thả ảnh hoặc chọn tệp": "Drop an image or choose a file",
    "PNG, JPG, WebP, GIF · Tối đa 20 MB": "PNG, JPG, WebP, GIF · Up to 20 MB",
    "Thông số": "Settings",
    "Đặt lại": "Reset",
    "Số cột": "Columns",
    "Tương phản": "Contrast",
    "Bộ ký tự": "Character set",
    "Cổ điển · .:-=+*#%@": "Classic · .:-=+*#%@",
    "Chi tiết · i1tfLCG08@": "Detailed · i1tfLCG08@",
    "Khối · ░▒▓█": "Blocks · ░▒▓█",
    "Nhị phân · 01": "Binary · 01",
    "Tự nhập": "Custom",
    "Ký tự từ thưa đến dày": "Characters from sparse to dense",
    "Màu chữ": "Text color",
    "Bạc hà": "Mint",
    Trắng: "White",
    Vàng: "Yellow",
    "Đen trên trắng": "Black on white",
    "Theo ảnh": "Image colors",
    "Đảo sáng tối": "Invert brightness",
    "Bản xem trước": "Preview",
    "Sao chép": "Copy",
    "↓ Tải TXT": "↓ Save TXT",
    "↓ Tải PNG": "↓ Save PNG",
    "Tranh ký tự": "ASCII art",
    "Văn bản ASCII": "ASCII text",
    "Mèo mẫu": "Sample cat",
    "Cần ít nhất hai ký tự khác nhau.":
      "Enter at least two different characters.",
    "Hãy chọn PNG, JPG, WebP hoặc GIF tối đa 20 MB.":
      "Choose a PNG, JPG, WebP or GIF up to 20 MB.",
    "Không đọc được ảnh. Thử ảnh khác dưới 64 megapixel.":
      "Could not read this image. Try another one under 64 megapixels.",
    "Đã sao chép. Dán vào trình soạn thảo dùng phông monospace.":
      "Copied. Paste into an editor with a monospace font.",
    "Nhấn Ctrl+C hoặc Cmd+C để sao chép.": "Press Ctrl+C or Cmd+C to copy.",
    "Không thể xuất ảnh. Hãy giảm số cột.":
      "Could not export the image. Try fewer columns.",
    "Biến đường link thành một bức vẽ có thể quét.":
      "Turn a link into a scannable doodle.",
    "Đường link": "Link",
    "Hình chính": "Main doodle",
    "Tạo QR ✦": "Generate QR ✦",
    "Tạo mẫu khác ✦": "Try another design ✦",
    "Chọn một hình để ưu tiên vẽ lớn. Các hình còn lại được phối ngẫu nhiên.":
      "Choose a featured doodle. The rest are picked at random.",
    "Đang tải công cụ…": "Loading…",
    "↻ Xem lại nét vẽ": "↻ Replay drawing",
    "Mã QR": "QR code",
    "Không tải được thư viện QR. Kiểm tra kết nối và tải lại trang.":
      "Could not load the QR library. Check your connection and reload.",
    "Link quá dài. Hãy dùng link tối đa 450 byte sau khi chuẩn hóa.":
      "Use a shorter link (up to 450 bytes after normalization).",
    "Đang vẽ và kiểm tra…": "Drawing and checking…",
    "Mẫu thử · example.com": "Example · example.com",
    "QR tiêu chuẩn · Đã kiểm tra": "Standard QR · Verified",
    "✓ Đã kiểm tra mã QR": "✓ QR code verified",
    "Không xác minh được QR. Thử lại với link ngắn hơn.":
      "Could not verify the QR code. Try a shorter link.",
    "Bấm Tạo QR để cập nhật ảnh.": "Select Generate QR to update the image.",
    "Hãy nhập link HTTP hoặc HTTPS hợp lệ.":
      "Enter a valid HTTP or HTTPS link.",
    "✦ Ngẫu nhiên": "✦ Random",
    "Ngẫu nhiên": "Random",
    Tim: "Heart",
    Hoa: "Flower",
    Mèo: "Cat",
    Mây: "Cloud",
    "Vương miện": "Crown",
    Sao: "Star",
    Cá: "Fish",
    "Bánh kem": "Cake",
    "Hộp quà": "Gift",
    Nấm: "Mushroom",
    Nhà: "House",
    "Ma nhỏ": "Ghost",
    "Hành tinh": "Planet",
    Thỏ: "Rabbit",
    Gấu: "Bear",
    "Cà phê": "Coffee",
    "Máy ảnh": "Camera",
    Trăng: "Moon",
    "Tên lửa": "Rocket",
    "Anh đào": "Cherries",
    "Tia chớp": "Lightning",
    Kem: "Ice cream",
    Nơ: "Bow",
    "Máy bay giấy": "Paper plane",
  };
  const languages = ["vi", "en"];
  const url = new URL(location.href);
  let lang = url.searchParams.get("lang");
  if (!languages.includes(lang)) {
    try {
      lang = localStorage.getItem("tools.language");
    } catch {}
    if (!languages.includes(lang)) lang = "vi";
  }
  const translate = (key) =>
    lang === "en" && Object.hasOwn(en, key) ? en[key] : key;
  const controls = document.querySelector(".language");
  const bindings = [];
  const nodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (nodes.nextNode()) {
    const node = nodes.currentNode;
    if (node.parentElement.closest("script,style,#gen,#msg,legend")) continue;
    const original = node.data,
      key = original.trim().replace(/\s+/g, " ");
    if (Object.hasOwn(en, key))
      bindings.push(
        () => (node.data = original.replace(original.trim(), translate(key))),
      );
  }
  for (const node of document.querySelectorAll("[aria-label]")) {
    const key = node.getAttribute("aria-label");
    bindings.push(() => node.setAttribute("aria-label", translate(key)));
  }
  function refresh() {
    document.documentElement.lang = lang;
    for (const apply of bindings) apply();
    for (const button of controls.children)
      button.setAttribute("aria-pressed", String(button.value === lang));
    for (const anchor of document.querySelectorAll("a[href]:not([download])")) {
      const target = new URL(anchor.href, location.href);
      if (target.origin === location.origin) {
        target.searchParams.set("lang", lang);
        anchor.href = target.href;
      }
    }
    window.dispatchEvent(new Event("tools-language"));
  }
  window.ToolsLang = {
    t: translate,
    get code() {
      return lang;
    },
  };
  controls.onclick = (e) => {
    if (!languages.includes(e.target.value)) return;
    lang = e.target.value;
    try {
      localStorage.setItem("tools.language", lang);
    } catch {}
    url.searchParams.set("lang", lang);
    try {
      history.replaceState(null, "", url);
    } catch {}
    refresh();
  };
  refresh();
})();
