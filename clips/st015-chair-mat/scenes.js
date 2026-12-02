// เรื่องยาว #15 ภารกิจทวงเงินประกัน — ของเฉพาะตอน: ปึกเงิน แผ่นพื้นมีรอยวง ล้อเก้าอี้ แผ่นรองเก้าอี้ แฟ้มตรวจห้อง ตลับเมตร
const INK = '#151515';
const lw15 = (w, c = INK) => { ctx.lineWidth = w; ctx.strokeStyle = c; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; };
window.EP = STORY.make({ props: {
  money: (x, y, s) => { ctx.save(); ctx.translate(x, y + Math.sin(T * 3) * 8); ctx.scale(s, s);
    for (let i = 2; i >= 0; i--) { ctx.save(); ctx.translate(i * 18, -i * 14); ctx.rotate(-0.08 + i * 0.06); ctx.beginPath(); ctx.roundRect(-170, -85, 340, 170, 14); ctx.fillStyle = i ? '#6fbf73' : '#8fd694'; ctx.fill(); lw15(8); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 52, 0, Math.PI * 2); lw15(6, '#2e7d32'); ctx.stroke(); txt('฿', 0, 4, 70, '#2e7d32', {f: 'K', w: 800}); ctx.restore(); }
    ctx.restore(); },
  scratch: (x, y, s, o) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.roundRect(-300, -200, 600, 400, 18); ctx.fillStyle = '#c9925f'; ctx.fill(); lw15(9); ctx.stroke();
    ctx.save(); ctx.clip(); for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(-300, i * 60); ctx.lineTo(300, i * 60); lw15(3, 'rgba(90,50,20,0.35)'); ctx.stroke(); }
    const n = o.deep ? 22 : 14; for (let i = 0; i < n; i++) { const r = 40 + hash(i * 3) * 190; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.62, 0, hash(i) * 6, hash(i) * 6 + 1.2 + hash(i * 5) * 2.4); lw15(o.deep ? 5 : 3.5, 'rgba(255,240,215,0.85)'); ctx.stroke(); }
    ctx.restore(); ctx.restore(); },
  wheel: (x, y, s, o) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-30, -230); ctx.lineTo(30, -230); ctx.lineTo(30, -110); ctx.lineTo(-30, -110); ctx.closePath(); ctx.fillStyle = '#555'; ctx.fill(); lw15(7); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-110, -130, 220, 70, 20); ctx.fillStyle = '#3a3a3a'; ctx.fill(); lw15(7); ctx.stroke();
    ctx.save(); ctx.rotate(T * 3); ctx.beginPath(); ctx.arc(0, 30, 100, 0, Math.PI * 2); ctx.fillStyle = '#2b2b2b'; ctx.fill(); lw15(8); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 30, 36, 0, Math.PI * 2); ctx.fillStyle = '#888'; ctx.fill(); lw15(6); ctx.stroke(); ctx.restore();
    if (!o.clean) { for (let i = 0; i < 9; i++) { const a = 0.4 + i * 0.27 + T * 3; ctx.beginPath(); ctx.arc(Math.cos(a) * 100, 30 + Math.sin(a) * 100, 9, 0, Math.PI * 2); ctx.fillStyle = '#e0b46a'; ctx.fill(); lw15(3); ctx.stroke(); }
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-200 - i * 30, 20 + i * 40); ctx.lineTo(-130 - i * 30, 20 + i * 40); lw15(8, 'rgba(255,255,255,0.8)'); ctx.stroke(); } }
    ctx.restore(); },
  mat: (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-280, -150); ctx.lineTo(280, -150); ctx.lineTo(280, 150); ctx.lineTo(80, 150); ctx.lineTo(80, 220); ctx.lineTo(-80, 220); ctx.lineTo(-80, 150); ctx.lineTo(-280, 150); ctx.closePath();
    ctx.fillStyle = 'rgba(190,230,255,0.55)'; ctx.fill(); lw15(9); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-240, -110); ctx.lineTo(-120, -110); ctx.moveTo(-240, -80); ctx.lineTo(-170, -80); lw15(10, 'rgba(255,255,255,0.9)'); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(150, 110); ctx.lineTo(240, 20); lw15(8, 'rgba(255,255,255,0.7)'); ctx.stroke(); ctx.restore(); },
  clipboard: (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(0.06); ctx.beginPath(); ctx.roundRect(-150, -200, 300, 400, 18); ctx.fillStyle = '#a0724e'; ctx.fill(); lw15(8); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-125, -160, 250, 340, 8); ctx.fillStyle = '#fff'; ctx.fill(); lw15(5); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-60, -220, 120, 50, 12); ctx.fillStyle = '#bbb'; ctx.fill(); lw15(6); ctx.stroke();
    txt('ตรวจห้อง', 0, -110, 44, INK, {f: 'K', w: 800}); for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-90, -40 + i * 55); ctx.lineTo(90, -40 + i * 55); lw15(5, '#bbb'); ctx.stroke(); } ctx.restore(); },
  tape: (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const L = 120 + Math.abs(Math.sin(T * 1.2)) * 180; ctx.beginPath(); ctx.roundRect(-110, -100, 200, 200, 40); ctx.fillStyle = '#ffd23f'; ctx.fill(); lw15(9); ctx.stroke();
    ctx.beginPath(); ctx.arc(-10, 0, 40, 0, Math.PI * 2); ctx.fillStyle = '#333'; ctx.fill(); ctx.beginPath(); ctx.rect(90, 50, L, 40); ctx.fillStyle = '#fff6a8'; ctx.fill(); lw15(6); ctx.stroke();
    for (let i = 1; i < L / 30; i++) { ctx.beginPath(); ctx.moveTo(90 + i * 30, 50); ctx.lineTo(90 + i * 30, 66); lw15(4); ctx.stroke(); } ctx.restore(); },
} });
