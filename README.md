# Thiệp Cưới Dương Hoa & Nguyễn Mạnh - Lễ Vu Quy

Trang landing page thiệp cưới trực tuyến sang trọng, hiện đại với phong cách thiết kế **Cẩm Thạch - Vàng (`marble_yellow`)**, chuẩn bị chu đáo cho **Lễ Vu Quy** của cô dâu **Dương Hoa** và chú rể **Nguyễn Mạnh**.

- **Thiệp cưới online:** https://manhnguyen1789.github.io/thiep-cuoi-hoa-2026/
- **Tạo link khách mời hàng loạt:** https://manhnguyen1789.github.io/thiep-cuoi-hoa-2026/tao-link.html
- **Repository:** https://github.com/ManhNguyen1789/thiep-cuoi-hoa-2026

- **👰 Cô Dâu:** Dương Hoa (DUONG THI HOA)
- **🤵 Chú Rể:** Nguyễn Mạnh (NGUYEN VAN MANH)
- **📅 Thời gian tiệc cưới:** 18:00 Thứ Bảy, ngày 19/12/2026 (Đón khách: 17:00, Khai tiệc: 18:00)
- **🏛 Địa điểm tổ chức:** Số nhà 44 ngõ 556, cụm phố, tổ dân phố Ngọc Lâm, Phường Đa Mai, TP Bắc Ninh.

---

## Các tính năng nổi bật

1. **Cá nhân hóa tên khách mời linh hoạt qua URL:**
   - Hỗ trợ tham số `?guest=Tên_Khách_Mời` (hoặc `?to=...`).
   - Ví dụ: `https://ten-mien-cua-ban/?guest=Anh%20Nam%20%26%20Người%20thương`
   - Tên khách xuất hiện trang trọng ở bìa thiệp, thư mời và tự động điền sẵn vào form xác nhận tham dự (RSVP).
   - Có sẵn trang công cụ `tao-link.html` và script `generate-links.py` để tạo hàng loạt link mời gửi bạn bè, người thân chỉ với 1 cú click.

2. **Hiệu ứng & Trải nghiệm thị giác:**
   - Hiệu ứng cánh hoa / ánh kim rơi nhẹ nhàng trên nền HTML5 Canvas.
   - Nút **Mở thiệp cưới** kích hoạt tự động phát nhạc và cuộn trang mượt mà (có bảng điều khiển tạm dừng / dừng cuộn).
   - Nhạc nền: Bài hát "I Do" - Đức Phúc & 911 (tự động phát và lặp vô hạn).
   - Album 20 ảnh cưới với Carousel trượt ảnh 3D và Lightbox modal xem phóng to full màn hình.
   - Đồng hồ đếm ngược thời gian thực đến ngày tiệc cưới 19/12/2026.
   - Bộ lịch tháng 12/2026 đánh dấu ngày cưới + nút thêm nhanh vào Google Calendar nhắc hẹn.
   - Bản đồ dẫn đường một chạm mở Google Maps đến tận cửa nhà gái tại Đa Mai, Bắc Ninh.
   - Hộp mừng cưới tương tác chạm mở phong bì, hiển thị số tài khoản VietinBank và mã QR tiện lợi cho khách gửi quà mừng.
   - Sổ lưu bút lưu lại những lời chúc yêu thương của bạn bè ngay trên trình duyệt.

---

## Cấu trúc thư mục

```text
LandingPageThiepCuoiHoa/
├── index.html              # Trang thiệp cưới chính (HTML5 chuẩn, nhẹ, responsive)
├── styles.css              # Giao diện CSS tông màu Cẩm Thạch - Vàng
├── script.js               # Logic tương tác (nhạc, cuộn, ảnh, đếm ngược, rsvp)
├── tao-link.html           # Công cụ web tạo link mời cá nhân hóa hàng loạt
├── generate-links.py       # Script Python sinh link mời nhanh qua terminal
├── generate-links.js       # Script Node.js sinh link mời qua terminal
├── README.md               # Hướng dẫn chi tiết
└── assets/                 # Thư mục tài nguyên tối ưu
    ├── audio/
    │   └── ido.mp3         # Nhạc nền thiệp cưới
    ├── decor/              # Họa tiết cẩm thạch, lá cây, huy hiệu timeline
    ├── photos/             # 20 ảnh album cưới và ảnh chân dung cô dâu chú rể
    └── qr/
        └── qr-bride.png    # Mã QR ngân hàng VietinBank cô dâu Dương Hoa
```

---

## Hướng dẫn xem thử và chia sẻ cho bạn bè

### Xem thử cục bộ (Offline trên máy tính):
- Chỉ cần nhấp đúp vào file `index.html` hoặc `tao-link.html` để mở trực tiếp trên bất kỳ trình duyệt nào (Chrome, Edge, Safari, Firefox,...).

### Đưa lên mạng (Online) miễn phí:
Website đã được publish qua **GitHub Pages**. Mở link thiệp online ở trên để chia sẻ với khách; vào trang **Tạo link khách mời hàng loạt**, dán danh sách tên (mỗi dòng một tên hoặc cách nhau bằng dấu phẩy), rồi nhấn **Tạo link mời hàng loạt**. Có thể sao chép riêng từng link hoặc cả danh sách.

Mã nguồn và tài nguyên nằm trong repository GitHub ở trên. Khi cần cập nhật website từ máy này, commit thay đổi và push lên nhánh `main`; GitHub Pages sẽ tự build và publish lại.
