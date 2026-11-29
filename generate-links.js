// Script sinh link mời cưới cá nhân hóa - Lễ Vu Quy Dương Hoa & Nguyễn Mạnh
// Cách dùng trong terminal:
//   node generate-links.js "Anh Nam, Chị Lan" "https://ten-mien-cua-ban/"
// Có thể đặt THIEP_BASE_URL thay cho tham số URL cuối.

function generate(input, baseUrl) {
  if (!input) {
    console.log('Cách dùng: node generate-links.js "Tên 1, Tên 2\\nTên 3" "https://ten-mien-cua-ban/"');
    return;
  }
  if (!baseUrl) {
    console.error('Thiếu URL website. Truyền URL ở tham số cuối hoặc đặt biến THIEP_BASE_URL.');
    process.exitCode = 1;
    return;
  }
  const normalizedBase = new URL(baseUrl);
  normalizedBase.search = '';
  normalizedBase.hash = '';
  if (!normalizedBase.pathname.endsWith('/') && !normalizedBase.pathname.toLowerCase().endsWith('/index.html')) normalizedBase.pathname += '/';
  const names = [...new Set(input.split(/[\n,]+/).map(s => s.trim()).filter(Boolean))];
  console.log(`\n=== TẠO THÀNH CÔNG ${names.length} LINK MỜI CƯỚI (LỄ VU QUY) ===\n`);
  names.forEach((name, i) => {
    const url = `${normalizedBase.href}?guest=${encodeURIComponent(name)}`;
    console.log(`${i + 1}. ${name}:`);
    console.log(`   ${url}\n`);
  });
}

const args = process.argv.slice(2);
const baseUrl = process.env.THIEP_BASE_URL || args.at(-1);
const input = baseUrl === args.at(-1) ? args.slice(0, -1).join(' ') : args.join(' ');
generate(input, baseUrl);
