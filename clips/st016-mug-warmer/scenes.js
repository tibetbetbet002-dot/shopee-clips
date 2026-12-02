// เรื่องยาว #16 บันทึกของกาแฟที่ไม่เคยถูกดื่ม — ของเฉพาะตอน: แก้วกาแฟมีหน้า ที่อุ่นแก้ว เทอร์โมมิเตอร์ ไมโครเวฟ
const INK = '#151515';
const lw16 = (w, c = INK) => { ctx.lineWidth = w; ctx.strokeStyle = c; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; };
function steam16(x, y, n, s) { for (let i = 0; i < n; i++) { const ph = (T * 0.7 + i / n) % 1; ctx.save(); ctx.globalAlpha = (1 - ph) * 0.85; ctx.translate(x + (i - (n - 1) / 2) * 50 * s, y - ph * 200 * s);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(25 * s, -30 * s, 0, -60 * s); ctx.quadraticCurveTo(-25 * s, -90 * s, 0, -120 * s); lw16(12 * s, '#fff'); ctx.stroke(); ctx.restore(); } }
function mug16(o) { const heat = o.heat ?? 3, col = ['#8fb8de', '#c9a27a', '#e08a4a', '#e2583e'][Math.max(0, Math.min(3, heat))];
  ctx.beginPath(); ctx.arc(130, 10, 60, -1.2, 1.2); lw16(30); ctx.stroke(); lw16(16, col); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-130, -130, 260, 270, [16, 16, 50, 50]); ctx.fillStyle = col; ctx.fill(); lw16(9); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -130, 130, 26, 0, 0, Math.PI * 2); ctx.fillStyle = '#5a3a22'; ctx.fill(); lw16(8); ctx.stroke();
  if (o.lid) { ctx.beginPath(); ctx.roundRect(-145, -170, 290, 44, 16); ctx.fillStyle = '#eee'; ctx.fill(); lw16(8); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-30, -195, 60, 30, 10); ctx.fillStyle = '#ddd'; ctx.fill(); lw16(6); ctx.stroke(); }
  const m = o.mood || 'happy'; for (const sd of [-1, 1]) { ctx.beginPath(); if (m === 'sad') { ctx.moveTo(sd * 45 - 16, -5); ctx.lineTo(sd * 45 + 16, 5 * -sd + 0); } else ctx.arc(sd * 45, 0, 12, 0, Math.PI * 2); if (m === 'sad') { lw16(8); ctx.stroke(); } else { ctx.fillStyle = INK; ctx.fill(); } }
  ctx.beginPath(); if (m === 'sad') ctx.arc(0, 75, 26, 1.15 * Math.PI, 1.85 * Math.PI); else ctx.arc(0, 40, 26, 0.15 * Math.PI, 0.85 * Math.PI); lw16(7); ctx.stroke();
  if (m === 'happy') for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 78, 30, 18, 10, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,120,140,0.6)'; ctx.fill(); }
  if (heat >= 1 && !o.lid) steam16(0, -160, heat, 1); }
window.EP = STORY.make({ props: {
  mug: (x, y, s, o) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); mug16(o);
    if (o.leak) for (let i = 0; i < 6; i++) { const ph = (T * 0.8 + i / 6) % 1, a = i * 1.05; ctx.save(); ctx.globalAlpha = 1 - ph; ctx.translate(Math.cos(a) * (170 + ph * 160), Math.sin(a) * (150 + ph * 140)); ctx.rotate(a);
      ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.lineTo(12, -14); ctx.moveTo(26, 0); ctx.lineTo(12, 14); lw16(9, '#ff7a3c'); ctx.stroke(); ctx.restore(); }
    ctx.restore(); },
  warmer: (x, y, s, o) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.roundRect(-220, 140, 440, 70, 26); ctx.fillStyle = '#f4f4f4'; ctx.fill(); lw16(9); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 150, 160, 22, 0, 0, Math.PI * 2); ctx.fillStyle = '#444'; ctx.fill(); lw16(6); ctx.stroke(); ctx.save(); ctx.globalAlpha = 0.5 + 0.3 * Math.sin(T * 4); ctx.beginPath(); ctx.ellipse(0, 150, 150, 18, 0, 0, Math.PI * 2); lw16(8, '#ff6b3c'); ctx.stroke(); ctx.restore();
    ctx.beginPath(); ctx.arc(170, 178, 12, 0, Math.PI * 2); ctx.fillStyle = '#2ecc71'; ctx.fill(); lw16(4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-220, 180); ctx.quadraticCurveTo(-300, 190, -330, 240); lw16(10, '#333'); ctx.stroke();
    if (o.mug) { ctx.translate(0, 0); mug16({mood: 'happy', heat: 3, lid: o.lid}); } ctx.restore(); },
  thermo: (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const lv = 0.25 + 0.6 * (1 - ((T * 0.15) % 1)); ctx.beginPath(); ctx.roundRect(-40, -260, 80, 400, 40); ctx.fillStyle = '#fff'; ctx.fill(); lw16(8); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 170, 70, 0, Math.PI * 2); ctx.fillStyle = '#e63946'; ctx.fill(); lw16(8); ctx.stroke(); ctx.fillStyle = '#e63946'; ctx.fillRect(-18, 140 - lv * 380, 36, lv * 380); for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(40, -220 + i * 60); ctx.lineTo(70, -220 + i * 60); lw16(5); ctx.stroke(); } ctx.restore(); },
  micro: (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.roundRect(-330, -220, 660, 420, 30); ctx.fillStyle = '#e6e6e6'; ctx.fill(); lw16(10); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-290, -180, 440, 340, 20); ctx.fillStyle = '#2b2b2b'; ctx.fill(); lw16(7); ctx.stroke(); ctx.save(); ctx.beginPath(); ctx.roundRect(-290, -180, 440, 340, 20); ctx.clip(); ctx.translate(-70, 60); ctx.scale(0.55, 0.55); mug16({mood: 'sad', heat: 0}); ctx.restore();
    ctx.beginPath(); ctx.roundRect(190, -170, 110, 70, 12); ctx.fillStyle = '#123'; ctx.fill(); txt('2:00', 245, -132, 40, '#7fffb0', {f: 'K', w: 800}); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(245, -40 + i * 70, 22, 0, Math.PI * 2); ctx.fillStyle = '#bbb'; ctx.fill(); lw16(5); ctx.stroke(); } ctx.restore(); },
} });
