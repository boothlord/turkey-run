// Ambient autumn leaves, hearth embers, feather bursts, dash sparks, and woodcut comic popups.
import { PALETTE } from './config.js';

export function drawParticlesAndLeaves(ctx, state) {
  ctx.save();
  const isKitchen = state.zoneId === 4;
  const leafPalette = [PALETTE.burntOrange, PALETTE.goldAmber, PALETTE.scarfCrimson];
  for (let i = 0; i < state.ambientLeaves.length; i += 1) {
    const leaf = state.ambientLeaves[i];
    ctx.save();
    ctx.translate(leaf.x, leaf.y);
    if (isKitchen) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 118, 42, 0.85)' : 'rgba(252, 229, 172, 0.65)';
      ctx.beginPath();
      ctx.arc(0, 0, i % 2 === 0 ? 3.8 : 2.6, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.rotate(leaf.rot);
      const s = leaf.size;
      ctx.fillStyle = leafPalette[leaf.tone % leafPalette.length];
      ctx.strokeStyle = PALETTE.espresso;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-s * 1.1, 0);
      ctx.lineTo(-s * 0.2, -s * 0.55);
      ctx.lineTo(s * 1.1, 0);
      ctx.lineTo(-s * 0.2, s * 0.55);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  for (let i = 0; i < state.particles.length; i += 1) {
    const p = state.particles[i];
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life / p.maxLife));
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    if (p.kind === 'feather') {
      ctx.fillStyle = p.tone === 0 ? PALETTE.burntOrange : p.tone === 1 ? PALETTE.goldAmber : PALETTE.cedar;
      ctx.strokeStyle = PALETTE.espresso;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 1.4, p.size * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (p.kind === 'ember') {
      ctx.fillStyle = p.tone === 0 ? PALETTE.hearthEmber : PALETTE.goldAmber;
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === 'spark') {
      ctx.fillStyle = PALETTE.wheat;
      ctx.fillRect(-p.size * 0.5, -p.size * 0.5, p.size, p.size);
    } else {
      ctx.fillStyle = 'rgba(244, 230, 196, 0.72)';
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  for (let i = 0; i < state.popups.length; i += 1) {
    const pop = state.popups[i];
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, pop.life / pop.maxLife));
    ctx.font = 'bold 23px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 5.4;
    ctx.strokeStyle = PALETTE.espresso;
    ctx.strokeText(pop.text, pop.x, pop.y);
    ctx.fillStyle = pop.tone === 'alert' ? '#FF8F59' : pop.tone === 'sage' ? '#CBE49E' : PALETTE.wheat;
    ctx.fillText(pop.text, pop.x, pop.y);
    ctx.restore();
  }
  ctx.restore();
}
