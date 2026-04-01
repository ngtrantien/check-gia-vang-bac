GÓI FILE STATIC CHO GITHUB PAGES
===============================

File gồm:
- index.html
- style.css
- script.js

Lưu ý quan trọng:
1) GitHub Pages KHÔNG chạy PHP, nên mình đã chuyển hướng sang bản static HTML/CSS/JS.
2) Phần World Spot dùng API public của Binance trong script.js.
3) Phần BTMC Dashboard hiện đang dùng dữ liệu mẫu để bạn có giao diện chạy ngay.
4) Nếu bạn có API/JSON thật cho BTMC, chỉ cần sửa mảng latestRows / historyRows trong script.js hoặc thay bằng fetch API.

Cách upload:
- Tạo repo GitHub
- Upload 3 file này lên root repo
- Bật Settings > Pages > Deploy from branch > main / root

Nếu muốn giống 100% layout trang gốc hơn, bạn gửi mình source đang dùng trên host hoặc file theme/plugin liên quan.
