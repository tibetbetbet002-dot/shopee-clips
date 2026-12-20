// คลิปสั้น sh001 เซรั่มสลายสิวอุดตัน — ของเฉพาะตอน: ขวดเซรั่ม, รูขุมขนซูมใกล้กับแก๊งสิวอุดตัน, ชุดครุย
const INK1 = '#151515';
const lw1 = (w, c = INK1) => { ctx.lineWidth = w; ctx.strokeStyle = c; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; };
function serum1(o) {
  ctx.beginPath(); ctx.roundRect(-150, -150, 300, 400, [60, 60, 40, 40]); ctx.fillStyle = '#2bb3a3'; ctx.fill(); lw1(10); ctx.stroke();
  ctx.save(); ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.roundRect(-120, -120, 50, 330, 25); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore();
  ctx.beginPath(); ctx.roundRect(-150, -20, 300, 200, 6); ctx.fillStyle = '#f7f7f7'; ctx.fill(); lw1(6); ctx.stroke();
  ctx.fillStyle = '#1e88e5'; ctx.fillRect(-35, -5, 70, 60);
  txt('EFFACLAR', 0, 95, 44, '#333', {f: 'K', w: 800}); txt('SERUM', 0, 140, 34, '#555', {f: 'K', w: 600});
  ctx.beginPath(); ctx.roundRect(-70, -230, 140, 90, 14); ctx.fillStyle = '#fff'; ctx.fill(); lw1(8); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -270, 60, 70, 0, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); lw1(8); ctx.stroke();
  if (o.drop) { const ph = (T * 0.9) % 1; ctx.save(); ctx.globalAlpha = 1 - ph * 0.6; ctx.beginPath(); ctx.ellipse(0, 290 + ph * 160, 22, 30, 0, 0, Math.PI * 2); ctx.fillStyle = '#7fe0d4'; ctx.fill(); lw1(5); ctx.stroke(); ctx.restore(); }
}
function blob1(x, y, r, mood, melt) {
  const wob = Math.sin(T * 6 + x) * 6; ctx.save(); ctx.translate(x, y);
  const h = melt ? 0.45 : 1; ctx.beginPath(); ctx.ellipse(0, r * (1 - h), r * (melt ? 1.35 : 1) + wob * 0.3, r * h, 0, 0, Math.PI * 2);
  ctx.fillStyle = melt ? '#e8d9a8' : '#f2e3b3'; ctx.fill(); lw1(7); ctx.stroke();
  const ey = r * (1 - h) - r * h * 0.2;
  for (const sd of [-1, 1]) { ctx.beginPath(); if (mood === 'angry') { ctx.moveTo(sd * r * 0.55, ey - 18); ctx.lineTo(sd * r * 0.15, ey - 6); lw1(6); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(sd * r * 0.32, ey, melt ? 6 : 9, 0, Math.PI * 2); ctx.fillStyle = INK1; ctx.fill(); }
  ctx.beginPath(); if (melt) ctx.ellipse(0, ey + 22, 12, 9, 0, 0, Math.PI * 2); else ctx.arc(0, ey + 10, 16, 0.15 * Math.PI, 0.85 * Math.PI); lw1(5); ctx.stroke();
  if (melt) { ctx.beginPath(); ctx.ellipse(0, ey + 22, 12, 9, 0, 0, Math.PI * 2); ctx.fillStyle = INK1; ctx.fill(); }
  ctx.restore();
}
function pore1(o) {
  ctx.beginPath(); ctx.roundRect(-420, -60, 840, 420, 40); ctx.fillStyle = '#f6c9a8'; ctx.fill(); lw1(9); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-160, -60); ctx.quadraticCurveTo(-60, 120, -40, 340); ctx.lineTo(40, 340); ctx.quadraticCurveTo(60, 120, 160, -60); ctx.fillStyle = '#d99a7a'; ctx.fill(); lw1(8); ctx.stroke();
  const m = !!o.melt;
  blob1(-60, m ? 60 : 10, 80, 'angry', m); blob1(70, m ? 90 : 40, 70, 'smug', m); blob1(0, m ? 190 : 150, 65, 'angry', m);
  if (o.drops) for (let i = 0; i < 5; i++) { const ph = (T * 0.8 + i / 5) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; ctx.beginPath(); ctx.ellipse(-200 + i * 100, -300 + ph * 300, 18, 25, 0, 0, Math.PI * 2); ctx.fillStyle = '#7fe0d4'; ctx.fill(); lw1(4); ctx.stroke(); ctx.restore(); }
  if (o.label) txt('รูขุมขนอุดตัน', 0, 420, 46, '#fff', {f: 'K', w: 800});
}
window.EP = STORY.make({ props: {
  serum: (x, y, s, o) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(T * 1.6) * 0.04); serum1(o); ctx.restore(); },
  pore: (x, y, s, o) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); pore1(o); ctx.restore(); },
  gown: (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-120, -160); ctx.lineTo(120, -160); ctx.lineTo(170, 200); ctx.lineTo(-170, 200); ctx.closePath(); ctx.fillStyle = '#222'; ctx.fill(); lw1(8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-40, -160); ctx.lineTo(0, -60); ctx.lineTo(40, -160); ctx.fillStyle = '#c1121f'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-130, -260); ctx.lineTo(0, -310); ctx.lineTo(130, -260); ctx.lineTo(0, -210); ctx.closePath(); ctx.fillStyle = '#222'; ctx.fill(); lw1(6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(100, -265); ctx.lineTo(110, -170 + Math.sin(T * 4) * 8); lw1(6, '#ffd23f'); ctx.stroke(); ctx.restore(); },
} });
