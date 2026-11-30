/**
 * THIỆP CƯỚI DƯƠNG HOA & NGUYỄN MẠNH - LỄ VU QUY
 * Script điều khiển tính năng tương tác & trải nghiệm
 */

document.addEventListener("DOMContentLoaded", () => {
  const features = [
    ["Cá nhân hóa khách mời", initGuestPersonalization],
    ["Nhạc nền và nút mở thiệp", initAudioAndScroll],
    ["Hiệu ứng cánh hoa", initPetalsCanvas],
    ["Album ảnh cưới", initGallery],
    ["Đồng hồ và lịch", initCountdownAndCalendar],
    ["Xác nhận tham dự", initRSVP],
    ["Sổ lưu bút", initGuestbook],
    ["Hộp quà và sao chép tài khoản", initGiftEnvelope],
  ];

  // Keep one feature's initialization error from disabling the rest of the invite.
  features.forEach(([name, initialize]) => {
    try {
      initialize();
    } catch (error) {
      console.error(`Không thể khởi tạo tính năng: ${name}`, error);
    }
  });
});

/* ========================================================
   1. CÁ NHÂN HÓA KHÁCH MỜI
   ======================================================== */
function initGuestPersonalization() {
  const params = new URLSearchParams(window.location.search);
  const guestRaw = params.get("guest") || params.get("to") || params.get("u");
  const guestDisplay = document.getElementById("guest-name-display");
  const guestInput = document.getElementById("guest-name");
  const wishInput = document.getElementById("wish-name");

  if (guestRaw && guestRaw.trim()) {
    const guestName = guestRaw.trim();
    if (guestDisplay) {
      guestDisplay.textContent = guestName;
    }
    if (guestInput) {
      guestInput.value = guestName;
    }
    if (wishInput) {
      wishInput.value = guestName;
    }
    document.title = `Thiệp cưới Dương Hoa & Nguyễn Mạnh - Kính gửi ${guestName}`;
  }
}

/* ========================================================
   2. NHẠC NỀN & TỰ ĐỘNG CUỘN TRANG
   ======================================================== */
function initAudioAndScroll() {
  const audio = document.getElementById("bg-audio");
  const musicToggle = document.getElementById("music-toggle");
  const openInviteBtn = document.getElementById("open-invite");
  const scrollControls = document.getElementById("scroll-controls");
  const scrollToggle = document.getElementById("scroll-toggle");
  const scrollStop = document.getElementById("scroll-stop");
  const scrollStatus = document.getElementById("scroll-status");

  let isAutoScrolling = false;
  let scrollSpeed = 1.2; // pixels per frame
  let animationFrameId = null;

  function playMusic() {
    if (!audio) return;
    audio.play().then(() => {
      if (musicToggle) {
        musicToggle.setAttribute("aria-pressed", "true");
        musicToggle.textContent = "Tắt nhạc";
      }
    }).catch(() => {
      // Browser blocked autoplay
    });
  }

  function pauseMusic() {
    if (!audio) return;
    audio.pause();
    if (musicToggle) {
      musicToggle.setAttribute("aria-pressed", "false");
      musicToggle.textContent = "Bật nhạc";
    }
  }

  if (musicToggle) {
    musicToggle.addEventListener("click", () => {
      if (audio.paused) {
        playMusic();
      } else {
        pauseMusic();
      }
    });
  }

  // Tự động cuộn trang mượt mà
  function stepScroll() {
    if (!isAutoScrolling) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (window.scrollY >= maxScroll - 5) {
      stopAutoScroll();
      return;
    }
    window.scrollBy(0, scrollSpeed);
    animationFrameId = requestAnimationFrame(stepScroll);
  }

  function startAutoScroll() {
    isAutoScrolling = true;
    document.documentElement.classList.add("is-auto-scrolling");
    if (scrollControls) scrollControls.hidden = false;
    if (scrollToggle) scrollToggle.textContent = "Tạm dừng";
    if (scrollStatus) scrollStatus.textContent = "Đang xem thiệp…";
    cancelAnimationFrame(animationFrameId);
    animationFrameId = requestAnimationFrame(stepScroll);
  }

  function pauseAutoScroll() {
    isAutoScrolling = false;
    cancelAnimationFrame(animationFrameId);
    if (scrollToggle) scrollToggle.textContent = "Tiếp tục";
    if (scrollStatus) scrollStatus.textContent = "Đã tạm dừng";
  }

  function stopAutoScroll() {
    isAutoScrolling = false;
    cancelAnimationFrame(animationFrameId);
    document.documentElement.classList.remove("is-auto-scrolling");
    if (scrollControls) scrollControls.hidden = true;
  }

  if (openInviteBtn) {
    openInviteBtn.addEventListener("click", () => {
      playMusic();
      const target = document.getElementById("invitation");
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        setTimeout(() => {
          startAutoScroll();
        }, 800);
      }
    });
  }

  if (scrollToggle) {
    scrollToggle.addEventListener("click", () => {
      if (isAutoScrolling) {
        pauseAutoScroll();
      } else {
        startAutoScroll();
      }
    });
  }

  if (scrollStop) {
    scrollStop.addEventListener("click", stopAutoScroll);
  }

  // Nếu người dùng tự cuộn bằng tay thì tạm dừng tự cuộn
  let touchStartY = 0;
  window.addEventListener("touchstart", (e) => {
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  window.addEventListener("touchmove", (e) => {
    if (isAutoScrolling && Math.abs(e.touches[0].clientY - touchStartY) > 10) {
      pauseAutoScroll();
    }
  }, { passive: true });

  window.addEventListener("wheel", () => {
    if (isAutoScrolling) {
      pauseAutoScroll();
    }
  }, { passive: true });
}

/* ========================================================
   3. HIỆU ỨNG CÁNH HOA / ÁNH KIM RƠI NHẸ NHÀNG
   ======================================================== */
function initPetalsCanvas() {
  const canvas = document.getElementById("petals-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const petalsCount = 22;
  const petals = [];

  const petalColors = [
    "rgba(197, 168, 128, 0.65)", // Gold light
    "rgba(167, 133, 85, 0.55)",  // Gold primary
    "rgba(244, 236, 223, 0.75)", // Cream
    "rgba(255, 235, 205, 0.6)"   // Warm floral
  ];

  for (let i = 0; i < petalsCount; i++) {
    petals.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 8 + 5,
      speedX: Math.random() * 1.2 - 0.6,
      speedY: Math.random() * 1.2 + 0.6,
      angle: Math.random() * 360,
      spin: Math.random() * 2 - 1,
      color: petalColors[Math.floor(Math.random() * petalColors.length)]
    });
  }

  let isTabActive = true;
  document.addEventListener("visibilitychange", () => {
    isTabActive = !document.hidden;
  });

  function render() {
    if (isTabActive) {
      ctx.clearRect(0, 0, width, height);

      petals.forEach((p) => {
        p.x += p.speedX + Math.sin(p.angle * 0.02) * 0.5;
        p.y += p.speedY;
        p.angle += p.spin;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.angle * Math.PI) / 180);

        ctx.fillStyle = p.color;
        ctx.beginPath();
        // Hình cánh hoa oval mềm mại
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(p.size / 2, -p.size / 2, p.size, 0, 0, p.size * 1.5);
        ctx.bezierCurveTo(-p.size, 0, -p.size / 2, -p.size / 2, 0, 0);
        ctx.fill();

        ctx.restore();
      });
    }
    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}

/* ========================================================
   4. ALBUM ẢNH CƯỚI - 3D Carousel giống thiệp gốc ChungDoi
   perspective + translateX/Z + rotateY + scale + opacity
   ======================================================== */
function initGallery() {
  const totalPhotos = 20;
  const photoPaths = [];
  for (let i = 1; i <= totalPhotos; i++) {
    photoPaths.push(`assets/photos/photo-${String(i).padStart(2, '0')}.jpg`);
  }

  let currentIndex = 0;

  const stage = document.getElementById("gallery3d-stage");
  const counter = document.getElementById("gallery-counter");
  const btnPrev = document.getElementById("gallery-prev");
  const btnNext = document.getElementById("gallery-next");

  // Lightbox
  const dialog = document.getElementById("photo-dialog");
  const dialogImg = document.getElementById("dialog-img");
  const dialogCounter = document.getElementById("dialog-counter");
  const dialogPrev = document.getElementById("dialog-prev");
  const dialogNext = document.getElementById("dialog-next");
  const dialogClose = document.querySelector(".dialog-close");

  if (!stage) return;

  // Vị trí 7 slot từ -3 đến +3 xung quanh ảnh active (index 0 = active)
  // Offset slots: [-3, -2, -1, 0, 1, 2, 3]
  const SLOT_STYLES = [
    { tx: -180, tz: -450, ry: -135, scale: 0.70, opacity: 0.30, zIdx: 97 },
    { tx: -120, tz: -300, ry: -90,  scale: 0.70, opacity: 0.50, zIdx: 98 },
    { tx:  -60, tz: -150, ry: -45,  scale: 0.85, opacity: 0.75, zIdx: 99 },
    { tx:    0, tz:    0, ry:   0,  scale: 1.00, opacity: 1.00, zIdx: 100 }, // active
    { tx:   60, tz: -150, ry:  45,  scale: 0.85, opacity: 0.75, zIdx: 99 },
    { tx:  120, tz: -300, ry:  90,  scale: 0.70, opacity: 0.50, zIdx: 98 },
    { tx:  180, tz: -450, ry: 135,  scale: 0.70, opacity: 0.30, zIdx: 97 },
  ];

  // Tạo 7 phần tử DOM cho carousel
  const items = [];
  for (let i = 0; i < 7; i++) {
    const div = document.createElement("div");
    div.className = "gallery3d-item";
    const img = document.createElement("img");
    img.alt = `Ảnh cưới ${i + 1}`;
    div.appendChild(img);
    stage.appendChild(div);
    items.push({ el: div, img });
  }

  function updateCarousel(instant = false) {
    items.forEach((item, slotIdx) => {
      const photoIdx = (currentIndex + slotIdx - 3 + totalPhotos) % totalPhotos;
      item.img.src = photoPaths[photoIdx];

      const s = SLOT_STYLES[slotIdx];
      item.el.style.transform = `translateX(${s.tx}%) translateZ(${s.tz}px) rotateY(${s.ry}deg) scale(${s.scale})`;
      item.el.style.opacity = s.opacity;
      item.el.style.zIndex = s.zIdx;

      if (instant) {
        item.el.style.transition = "none";
      } else {
        item.el.style.transition = "transform 1500ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 1500ms ease-in-out";
      }

      // Active item
      if (slotIdx === 3) {
        item.el.classList.add("active");
      } else {
        item.el.classList.remove("active");
      }
    });

    if (counter) counter.textContent = `${currentIndex + 1} / ${totalPhotos}`;

    if (dialog && dialog.open) {
      if (dialogImg) dialogImg.src = photoPaths[currentIndex];
      if (dialogCounter) dialogCounter.textContent = `${currentIndex + 1} / ${totalPhotos}`;
    }
  }

  function goTo(idx) {
    currentIndex = (idx + totalPhotos) % totalPhotos;
    updateCarousel();
  }

  // Khởi tạo ngay không transition
  updateCarousel(true);
  // Sau đó bật transition
  requestAnimationFrame(() => {
    items.forEach(item => {
      item.el.style.transition = "transform 1500ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 1500ms ease-in-out";
    });
  });

  if (btnPrev) btnPrev.addEventListener("click", () => goTo(currentIndex - 1));
  if (btnNext) btnNext.addEventListener("click", () => goTo(currentIndex + 1));

  // Click ảnh active → mở lightbox
  if (stage && dialog) {
    stage.addEventListener("click", (e) => {
      const clicked = e.target.closest(".gallery3d-item");
      if (!clicked) return;

      const slotIdx = items.findIndex(item => item.el === clicked);
      if (slotIdx === 3) {
        // Active → mở lightbox
        if (dialogImg) dialogImg.src = photoPaths[currentIndex];
        if (dialogCounter) dialogCounter.textContent = `${currentIndex + 1} / ${totalPhotos}`;
        dialog.showModal();
      } else {
        // Click ảnh bên cạnh → chuyển
        goTo(currentIndex + (slotIdx - 3));
      }
    });
  }

  // Vuốt chạm điện thoại
  let touchStartX = 0;
  if (stage) {
    stage.addEventListener("touchstart", e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", e => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) goTo(currentIndex + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  if (dialogClose && dialog) dialogClose.addEventListener("click", () => dialog.close());
  if (dialogPrev) dialogPrev.addEventListener("click", () => goTo(currentIndex - 1));
  if (dialogNext) dialogNext.addEventListener("click", () => goTo(currentIndex + 1));
  if (dialog) dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });

  window.addEventListener("keydown", e => {
    if (!dialog || !dialog.open) return;
    if (e.key === "ArrowLeft") goTo(currentIndex - 1);
    if (e.key === "ArrowRight") goTo(currentIndex + 1);
  });

  // ---------- Tự trượt -------------------------------------------------
    let autoSlideInterval = null;
    const startAutoSlide = () => {
        if (autoSlideInterval) return;
        autoSlideInterval = setInterval(() => {
            if (!dialog || !dialog.open) goTo(currentIndex + 1);
        }, 5000);          // Giữ ảnh lâu hơn để chuyển slide thư thái hơn.
    };
    const stopAutoSlide = () => {
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
            autoSlideInterval = null;
        }
    };

    // Bắt đầu tự trượt ngay khi render lần đầu
    startAutoSlide();

}

/* ========================================================
   5. ĐỒNG HỒ ĐẾM NGƯỢC & BỘ LỊCH THÁNG 12/2026
   ======================================================== */
function initCountdownAndCalendar() {
  // Mục tiêu: 18:00 ngày 19/12/2026 (Giờ Việt Nam UTC+7)
  const targetDate = new Date("2026-12-19T18:00:00+07:00").getTime();

  const daysEl = document.querySelector("[data-days]");
  const hoursEl = document.querySelector("[data-hours]");
  const minutesEl = document.querySelector("[data-minutes]");
  const secondsEl = document.querySelector("[data-seconds]");

  function updateCountdown() {
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff <= 0) {
      if (daysEl) daysEl.textContent = "00";
      if (hoursEl) hoursEl.textContent = "00";
      if (minutesEl) minutesEl.textContent = "00";
      if (secondsEl) secondsEl.textContent = "00";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    if (daysEl) daysEl.textContent = days < 10 ? `0${days}` : days;
    if (hoursEl) hoursEl.textContent = hours < 10 ? `0${hours}` : hours;
    if (minutesEl) minutesEl.textContent = minutes < 10 ? `0${minutes}` : minutes;
    if (secondsEl) secondsEl.textContent = seconds < 10 ? `0${seconds}` : seconds;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // RENDER BỘ LỊCH THÁNG 12/2026
  // Tháng 12/2026 bắt đầu từ Thứ Ba (ngày 1 = Thứ Ba).
  const calGrid = document.getElementById("calendar");
  if (calGrid) {
    const headers = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
    headers.forEach((h) => {
      const span = document.createElement("span");
      span.className = "cal-header";
      span.textContent = h;
      calGrid.appendChild(span);
    });

    // Ngày 1/12/2026 là Thứ Ba -> Có 1 ô trống (Thứ Hai)
    const emptyCell = document.createElement("span");
    emptyCell.className = "cal-day empty";
    calGrid.appendChild(emptyCell);

    // 31 ngày trong tháng 12
    for (let day = 1; day <= 31; day++) {
      const dayEl = document.createElement("span");
      dayEl.className = "cal-day";
      dayEl.textContent = day;

      if (day === 19) {
        dayEl.classList.add("wedding-party");
        dayEl.title = "Tiệc cưới Nhà Gái (18:00)";
      } else if (day === 20) {
        dayEl.classList.add("wedding-ceremony");
        dayEl.title = "Lễ cưới";
      }

      calGrid.appendChild(dayEl);
    }
  }

  // LINK GOOGLE CALENDAR
  const calLink = document.getElementById("calendar-link");
  if (calLink) {
    const title = encodeURIComponent("Tiệc cưới Lễ Vu Quy - Dương Hoa & Nguyễn Mạnh");
    const details = encodeURIComponent("Trân trọng kính mời quý khách đến dự tiệc mừng Lễ Vu Quy của cô dâu Dương Hoa và chú rể Nguyễn Mạnh vào lúc 18:00 Thứ Bảy 19/12/2026.");
    const location = encodeURIComponent("Số nhà 44 ngõ 556 cụm phố Ngọc Lâm, Phường Đa Mai, TP Bắc Ninh");
    // Thời gian: 19/12/2026 từ 17:00 đến 21:00 VN (10:00Z - 14:00Z)
    const dates = "20261219T100000Z/20261219T140000Z";
    calLink.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
  }
}

/* ========================================================
   6. FORM XÁC NHẬN THAM DỰ (RSVP)
   ======================================================== */
function initRSVP() {
  const form = document.getElementById("rsvp-form");
  const feedback = document.getElementById("rsvp-feedback");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const responseSelect = form.response;
    const responseText = responseSelect.options[responseSelect.selectedIndex].text;
    const count = form.count.value;

    const message = `[Xác nhận tham dự cưới]\nKhách mời: ${name}\nPhản hồi: ${responseText}\nSố lượng: ${count} người\nGửi đến cô dâu Dương Hoa & chú rể Nguyễn Mạnh!`;

    copyText(message).then((copied) => {
      if (feedback) {
        feedback.textContent = copied
          ? "✅ Đã sao chép phản hồi! Bạn có thể dán vào Zalo hoặc tin nhắn để gửi cho cô dâu chú rể."
          : `Cảm ơn ${name} đã phản hồi! Hãy gửi nội dung xác nhận qua Zalo hoặc tin nhắn nhé.`;
        feedback.style.color = "#2b7a4b";
      }
    });
  });
}

/* ========================================================
   7. SỔ LƯU BÚT (LOCAL STORAGE)
   ======================================================== */
function initGuestbook() {
  const form = document.getElementById("wish-form");
  const wishesList = document.getElementById("wishes-list");

  const storageKey = "wedding_wishes_duonghoa_2026";
  const defaultWishes = [];

  function getWishes() {
    try {
      const data = localStorage.getItem(storageKey);
      if (!data) return defaultWishes;
      const wishes = JSON.parse(data);
      return Array.isArray(wishes) ? wishes : defaultWishes;
    } catch {
      return defaultWishes;
    }
  }

  function saveWishes(wishes) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(wishes));
    } catch {
      // Storage error
    }
  }

  function renderWishes() {
    if (!wishesList) return;
    const wishes = getWishes();
    wishesList.innerHTML = "";

    wishes.forEach((w) => {
      const card = document.createElement("div");
      card.className = "wish-card";
      card.innerHTML = `
        <span class="author">${escapeHtml(w.name)}</span>
        <span class="time">${escapeHtml(w.time)}</span>
        <p class="message">${escapeHtml(w.message)}</p>
      `;
      wishesList.appendChild(card);
    });
  }

  function escapeHtml(str) {
    return (str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  renderWishes();

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const message = form.message.value.trim();

      if (!name || !message) return;

      const wishes = getWishes();
      wishes.unshift({
        name: name,
        message: message,
        time: "Vừa xong"
      });

      saveWishes(wishes);
      renderWishes();
      form.message.value = "";
    });
  }
}

/* ========================================================
   8. HỘP QUÀ MỪNG & SAO CHÉP STK
   ======================================================== */
function initGiftEnvelope() {
  const toggleBtn = document.getElementById("gift-toggle");
  const details = document.getElementById("gift-card-reveal");
  const copyBtn = document.getElementById("copy-acc-btn");
  const accNum = document.getElementById("account-num");

  if (toggleBtn && details) {
    toggleBtn.addEventListener("click", () => {
      const isHidden = details.hidden;
      details.hidden = !isHidden;
      toggleBtn.setAttribute("aria-expanded", String(isHidden));
      if (isHidden) {
        details.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  if (copyBtn && accNum) {
    copyBtn.addEventListener("click", () => {
      const text = accNum.textContent.trim();
      copyText(text).then((copied) => {
        const origText = copyBtn.textContent;
        copyBtn.textContent = copied ? "✅ Đã sao chép số tài khoản!" : "Không thể sao chép tự động";
        setTimeout(() => {
          copyBtn.textContent = origText;
        }, 2500);
      });
    });
  }
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to the compatibility method below.
    }
  }

  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "");
  helper.style.position = "fixed";
  helper.style.opacity = "0";
  document.body.appendChild(helper);
  helper.select();
  const copied = document.execCommand("copy");
  helper.remove();
  return copied;
}
