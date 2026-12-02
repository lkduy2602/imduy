# ImDuy — Hướng dẫn sử dụng Logo (Logo Guidelines)

> Tài liệu tóm tắt một trang cho blog cá nhân **ImDuy** (`imduy.id.vn`). Giữ nguyên tỷ lệ, màu sắc và vùng an toàn để logo luôn sắc nét trên mọi kích thước.

## 1. Ý tưởng & Hệ thống phiên bản
- **Ý tưởng cốt lõi:** Thân chữ `D` là con trỏ soạn thảo hình chữ `I` (`I-beam`), ghép cùng nét cong tạo thành `ID` — vừa là "I'm Duy", vừa đại diện cho khoảnh khắc đang gõ bài viết.
- **Các phiên bản chính:**
  - `source/imduy-horizontal.svg` (`-on-dark.svg`): Lockup ngang chính — dùng cho header website, README, ảnh bìa.
  - `source/imduy-stacked.svg` (`-on-dark.svg`): Lockup dọc — dùng cho sticker, thẻ vuông, slide giới thiệu.
  - `source/imduy-symbol.svg` (`-on-dark.svg`): Biểu tượng đơn (`ID`) — dùng từ **24 px** trở lên.
  - `source/imduy-symbol-small.svg` (`-on-dark.svg`): Bản cắt cho kích thước nhỏ (**16–23 px**, nét dày 32 u, khoảng hở 24 u).
  - `source/imduy-favicon.svg`: Biểu tượng trên nền bo góc Ink `#0E1116` cho tab trình duyệt sáng lẫn tối.
  - `source/imduy-wordmark.svg`: Chữ **ImDuy** vẽ thủ công (outlined paths) khi cần đứng độc lập.
- **Thư mục bàn giao:**
  - `source/` — File vector gốc (filled paths, không stroke, không live `<text>`).
  - `digital/{symbol,horizontal,stacked,wordmark}/` — SVG và PNG trong suốt (512 px, 1024 px, 1200 px) kèm các bản một màu (`-black`, `-white`, `-mono-*`).
  - `web-icons/` — `favicon.ico`, `favicon.svg`, bộ PNG (`16/32/48/180/192/512`, `maskable-512`), `site.webmanifest`, `head-snippet.html`.
  - `social/` — `og-default.svg|.png` (1200×630) và `avatar.svg|.png` (800×800).
  - `presentation/` — `board.html` và ảnh slide trình bày kèm mockup thực tế.

## 2. Vùng an toàn (Clear space)
Giữ khoảng trống tối thiểu **1 × u** xung quanh cả 4 phía của logo (không đặt chữ, viền hay biểu tượng khác xâm lấn):
- Với biểu tượng và lockup: **u = chiều cao thanh serif ngang của con trỏ `I`** (`24/256` khung biểu tượng = `1/6` chiều cao chữ `D` của biểu tượng).
- Vùng an toàn luôn co giãn tỷ lệ theo kích thước hiển thị của logo — tuyệt đối không dùng khoảng cách pixel cố định.

## 3. Kích thước tối thiểu
| Phiên bản | Màn hình (Screen) | In ấn (Print) | Ghi chú |
|---|---|---|---|
| Lockup ngang (`imduy-horizontal`) | **96 px** rộng | **25 mm** rộng | Dưới mức này chuyển sang dùng biểu tượng đơn |
| Lockup dọc (`imduy-stacked`) | **64 px** rộng | **18 mm** rộng | — |
| Biểu tượng chuẩn (`imduy-symbol`) | **24 px** | **6 mm** | Dưới 24 px chuyển sang bản cắt nhỏ |
| Biểu tượng nhỏ / Favicon (`imduy-symbol-small` / `imduy-favicon`) | **16 px** | — | Tối ưu cho tab trình duyệt 16–20 px |

## 4. Bảng màu & Độ tương phản
| Tên màu | HEX | RGB | CMYK *(ước lượng)* | Pantone *(ước lượng)* |
|---|---|---|---|---|
| **Signal Orange** (Chính / Con trỏ `I`) | `#FF5A1F` | `255, 90, 31` | `0 / 75 / 90 / 0` | `172 C` |
| **Ink** (Trung tính đậm / Nền tối & chữ) | `#0E1116` | `14, 17, 22` | `75 / 65 / 55 / 85` | `Black 6 C` |
| **White** (Chữ/nét trên nền tối) | `#FFFFFF` | `255, 255, 255` | `0 / 0 / 0 / 0` | — |

> **Lưu ý độ tương phản & in ấn:**
> - Signal Orange `#FF5A1F` trên nền trắng đạt độ tương phản ~`3.1:1` — phù hợp cho khối đồ họa/biểu tượng nhưng **không dùng Signal Orange cho văn bản nội dung kích thước nhỏ trên nền trắng**.
> - Signal Orange trên nền Ink `#0E1116` đạt ~`6.1:1`; Ink trên nền trắng đạt ~`19:1`.
> - Giá trị CMYK và Pantone ở trên là **xấp xỉ tham khảo** — cần kiểm tra lại bằng mẫu test (proof) trực tiếp với nhà in.

## 5. Nền sử dụng hợp lệ
- **Nền trắng hoặc xám rất sáng:** Dùng bản chuẩn (`I` cam `#FF5A1F` + `D`/wordmark Ink `#0E1116`), bản một màu đen (`-black`), hoặc bản một màu Ink (`-mono-0e1116`). Bản biểu tượng một màu Signal Orange (`-mono-ff5a1f`) chỉ dùng cho biểu tượng đơn trên nền trắng hoặc Ink.
- **Nền tối (`#0E1116` hoặc đen):** Bắt buộc dùng bản `-on-dark` (`I` cam `#FF5A1F` + `D`/wordmark trắng `#FFFFFF`, đã được thu mảnh `0.5` đơn vị để bù hiện tượng lóa sáng *irradiation*), hoặc bản một màu trắng (`-white`).
- **Trên ảnh chụp / nền họa tiết:** Đặt bản một màu trắng hoặc đen lên vùng ảnh thoáng, ít chi tiết; hoặc dùng thẻ nền Ink `#0E1116` (`avatar.svg`, `imduy-favicon.svg`).

## 6. Kiểu chữ (Typography)
- **Wordmark ImDuy:** Toàn bộ 5 ký tự trong wordmark được vẽ từ đường path tùy chỉnh (`imduy-wordmark.svg`), **không tự gõ lại** bằng bất kỳ font chữ nào.
- **Kiểu chữ cho blog & tài liệu đi kèm:**
  - Tiêu đề & nội dung: **Be Vietnam Pro** (giấy phép mở **SIL Open Font License — OFL**).
  - Code & dữ liệu kỹ thuật: **JetBrains Mono** (giấy phép mở **SIL OFL**).
  - Dự phòng hệ thống (Web fallback): `system-ui, -apple-system, BlinkMacSystemFont, sans-serif` và `ui-monospace, monospace`.

## 7. Những điều cần tránh (Don'ts)
- Không kéo giãn, bóp méo tỷ lệ hoặc xoay nghiêng logo.
- Không tự ý đổi màu ngoài bảng màu chuẩn hoặc đặt bản nền sáng (`Ink`) lên nền tối (làm mất nét chữ `D` và wordmark).
- Không thêm đổ bóng (drop shadow), viền ngoài (outline), gradient hay hiệu ứng 3D.
- Không tách rời, thay đổi kích thước tương đối hoặc sắp xếp lại vị trí giữa biểu tượng và wordmark trong các bản lockup.
- Không đặt logo trực tiếp lên nền ảnh rối hoặc nền cam `#FF5A1F` (nếu dùng nền cam, chỉ đặt bản một màu trắng `-white`).
- Không dùng Signal Orange `#FF5A1F` làm màu chữ bài viết dài trên nền trắng.

## 8. Lưu ý pháp lý & Liên hệ
- **Kiểm tra nhãn hiệu:** Bộ logo chưa qua quy trình tra cứu bảo hộ nhãn hiệu (trademark search); nên rà soát trước khi đăng ký thương hiệu chính thức.
- **Liên hệ & lưu trữ:** Lê Khánh Duy (`lkduy2602@gmail.com`) — toàn bộ file vector gốc nằm tại `logo-kit/source/`.
