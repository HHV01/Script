// TOÀN BỘ chỗ phụ thuộc vào giao diện Google Flow nằm ở file này.
// Khi Flow đổi UI, chỉ cần sửa ở đây rồi chạy: python run.py run <project> --only ping
const SEL = {
  // Ô nhập prompt: lấy phần tử đầu tiên đang hiển thị khớp một trong các selector
  promptBox: ['textarea', 'div[contenteditable="true"]'],

  // Ảnh kết quả trong project. Mỗi ảnh được định danh bằng pathname của src (bỏ query token).
  // ⚠ CHƯA kiểm chứng với Flow thật — hãy xem ping báo bao nhiêu ảnh rồi chỉnh cho khớp.
  tileImg: 'img[src*="flow-content"], img[src*="googleusercontent"], img[src^="blob:"], img[src*="/asb/"]',

  // Dấu hiệu Flow đang vẽ (nếu thấy phần tử này thì coi là chưa xong)
  busy: ['[role="progressbar"]', 'mat-progress-bar', 'mat-spinner'],

  // Chế độ tạo ảnh: pipeline CHỈ tạo ảnh, không bao giờ tạo video.
  // imageMode: selector tuỳ chọn để chỉ thẳng nút "Image/Hình ảnh". Bỏ trống để tự tìm theo chữ.
  imageMode: '',
  // Exact section heading observed in Flow; fail closed on unknown/ambiguous UI.
  imageDefaultsHeading: /^(Chế độ mặc định của tính năng tạo hình ảnh|Image generation defaults|Default image generation settings)$/i,

  // Nút gửi: định vị chính xác nút tròn màu trắng có mũi tên đen ở góc dưới cùng bên phải
  sendButton(box) {
    const allButtons = [...document.querySelectorAll('button, div[role="button"], [role="button"]')].filter(b => {
      if (!b || b.disabled || b.offsetParent === null) return false;
      const r = b.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });

    // 1. Tìm các nút ở góc dưới bên phải (nơi chứa thanh công cụ prompt)
    const bottomButtons = allButtons.filter(b => {
      const r = b.getBoundingClientRect();
      return r.bottom >= window.innerHeight - 160 && r.right >= window.innerWidth * 0.4;
    }).sort((a, b) => {
      const ra = a.getBoundingClientRect();
      const rb = b.getBoundingClientRect();
      // Ưu tiên nút ở góc dưới cùng bên phải nhất
      return (rb.bottom + rb.right) - (ra.bottom + ra.right);
    });

    // Nút tròn màu trắng có mũi tên ở góc phải dưới cùng
    for (const b of bottomButtons) {
      const style = window.getComputedStyle(b);
      const isRound = style.borderRadius === '50%' || parseInt(style.borderRadius) >= 14;
      const isWhite = style.backgroundColor.includes('255, 255, 255') || style.backgroundColor === 'white';
      if (isRound || isWhite || b.querySelector('svg, path')) {
        return b;
      }
    }
    if (bottomButtons.length > 0) return bottomButtons[0];

    // 2. Fallback tìm theo label hoặc text
    const labelled = allButtons.find(b => {
      const text = [
        b.getAttribute('aria-label'),
        b.getAttribute('title'),
        b.textContent,
        ...[...b.querySelectorAll('svg, mat-icon, span, i')].map(s => s.getAttribute('aria-label') || s.textContent || s.getAttribute('data-icon'))
      ].filter(Boolean).join(' ').toLowerCase();

      return /tạo|bat dau tao|start creating|generate|create|gửi|send|arrow_forward|east|arrow|submit/i.test(text);
    });
    if (labelled) return labelled;

    return null;
  },

  stableMs: 1500,        // ảnh phải ổn định (không thêm/bớt) chừng này ms mới coi là xong
};
