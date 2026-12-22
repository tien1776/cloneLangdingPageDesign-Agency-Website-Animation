# Dipa Inhouse Landing Page (Clone)

Dự án clone giao diện landing page theo bản thiết kế Dribbble “Dipa Inhouse – Design Agency Website & Animation”, xây dựng bằng React + Vite + Tailwind CSS.

Điểm nhấn hero: chữ “D” kính 3D được dựng và render bằng Blender (Cycles), xuất PNG nền trong suốt và đưa vào trang.

## Công nghệ

- React 19 + Vite
- Tailwind CSS v4 (@tailwindcss/vite)
- Blender 5.x (script Python headless) cho asset glass-d

## Chạy dự án

Cài dependency:

`ash
npm install
`

Chạy dev server (khuyến nghị dùng lệnh này trên Windows vì tên thư mục có ký tự &):

`ash
node ./node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5173
`

Build production:

`ash
node ./node_modules/vite/bin/vite.js build
`

## Render lại chữ D bằng Blender

Script: lender/glass_d.py  
Output: src/assets/glass-d.png (và có thể lưu lender/glass_d.blend)

Ví dụ chạy (Blender cài sẵn trên máy):

`powershell
="320"
="1"
="1"
="glass_d_final.png"
& "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" --background --factory-startup --python "blender/glass_d.py"
`

## Cấu trúc chính

- src/components/ — các section của landing page (Hero, Services, Work, Contact, ...)
- src/assets/glass-d.png — ảnh chữ D kính render từ Blender
- lender/glass_d.py — script dựng scene/render Blender
- lender/glass_d.blend — file scene Blender
