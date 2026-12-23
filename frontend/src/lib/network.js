// Draws the hero network: labelled services around a hub, with pulses that
// travel in to the hub and back out to another service.

const SERVICES = ["Salesforce", "WhatsApp", "AWS", "Voice", "ArcGIS", "SMS"];
const DISTANCES = [0.94, 1, 0.9, 0.96, 1, 0.9];
const CYAN = "103, 232, 249";
const VIOLET = "167, 139, 250";
const TAU = Math.PI * 2;

// Fixed seed, so the layout is the same on every visit.
function seededRandom(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

function pointOnCurve(a, c, b, t) {
  const u = 1 - t;
  return {
    x: u * u * a.x + 2 * u * t * c.x + t * t * b.x,
    y: u * u * a.y + 2 * u * t * c.y + t * t * b.y,
  };
}

export function createNetwork(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return { setRunning() {}, setPointer() {}, resize() {}, destroy() {} };

  const random = seededRandom(11);
  const nodes = SERVICES.map((label, i) => ({
    label,
    angle: -Math.PI / 2 + 0.28 + (i / SERVICES.length) * TAU,
    distance: DISTANCES[i],
    x: 0,
    y: 0,
    pullX: 0,
    pullY: 0,
    flash: 0,
  }));
  const allDust = Array.from({ length: 46 }, () => ({
    angle: random() * TAU,
    distance: 0.25 + Math.sqrt(random()) * 0.85,
    phase: random() * TAU,
    x: 0,
    y: 0,
  }));
  const pulses = [
    { node: 0, inbound: true, t: 0.55 },
    { node: 2, inbound: false, t: 0.6 },
    { node: 4, inbound: true, t: 0.2 },
  ];

  let dust = allDust;
  let width = 0;
  let height = 0;
  let time = 0;
  let hubFlash = 0;
  let frame = 0;
  let last = 0;
  let running = false;
  let pointer = null;

  function update(dt) {
    time += dt;
    hubFlash = Math.max(0, hubFlash - dt * 1.6);

    for (const pulse of pulses) {
      pulse.t += dt * 0.42;
      if (pulse.t < 1) continue;
      pulse.t = 0;
      if (pulse.inbound) {
        hubFlash = 1;
        pulse.node = (pulse.node + 1 + Math.floor(random() * 5)) % nodes.length;
      } else {
        nodes[pulse.node].flash = 1;
      }
      pulse.inbound = !pulse.inbound;
    }
  }

  function layout(dt) {
    const cx = width / 2;
    const cy = height / 2;
    const rx = Math.max(60, Math.min(width / 2 - 62, 250));
    const ry = Math.max(60, Math.min(height / 2 - 34, 230));
    const ease = Math.min(1, dt * 6);

    nodes.forEach((node, i) => {
      node.flash = Math.max(0, node.flash - dt * 1.3);
      const baseX = cx + Math.cos(node.angle) * rx * node.distance;
      const baseY = cy + Math.sin(node.angle) * ry * node.distance;

      let pullX = 0;
      let pullY = 0;
      node.near = 0;
      if (pointer) {
        const dx = pointer.x - baseX;
        const dy = pointer.y - baseY;
        node.near = Math.max(0, 1 - Math.hypot(dx, dy) / 190);
        pullX = dx * node.near * 0.28;
        pullY = dy * node.near * 0.28;
      }
      node.pullX += (pullX - node.pullX) * ease;
      node.pullY += (pullY - node.pullY) * ease;
      node.x = baseX + node.pullX + Math.sin(time * 0.6 + i * 1.7) * 5;
      node.y = baseY + node.pullY + Math.cos(time * 0.5 + i * 2.1) * 6;
      // Bend each link slightly so the network looks organic.
      node.bend = {
        x: (cx + node.x) / 2 - (node.y - cy) * 0.16,
        y: (cy + node.y) / 2 + (node.x - cx) * 0.16,
      };
    });

    for (const dot of dust) {
      const angle = dot.angle + time * 0.018;
      dot.x = cx + Math.cos(angle) * (rx + 40) * dot.distance;
      dot.y = cy + Math.sin(angle) * (ry + 20) * dot.distance + Math.sin(time * 0.4 + dot.phase) * 5;
    }
    return { x: cx, y: cy };
  }

  function drawDust() {
    ctx.lineWidth = 1;
    for (let i = 0; i < dust.length; i++) {
      for (let j = i + 1; j < dust.length; j++) {
        const gap = Math.hypot(dust[i].x - dust[j].x, dust[i].y - dust[j].y);
        if (gap > 82) continue;
        ctx.strokeStyle = `rgba(${VIOLET}, ${(1 - gap / 82) * 0.24})`;
        ctx.beginPath();
        ctx.moveTo(dust[i].x, dust[i].y);
        ctx.lineTo(dust[j].x, dust[j].y);
        ctx.stroke();
      }
      ctx.fillStyle = `rgba(${VIOLET}, 0.5)`;
      ctx.beginPath();
      ctx.arc(dust[i].x, dust[i].y, 1.4, 0, TAU);
      ctx.fill();
    }
  }

  function drawPulse(pulse, hub) {
    const node = nodes[pulse.node];
    const color = pulse.inbound ? CYAN : VIOLET;
    for (let i = 14; i >= 0; i--) {
      const t = pulse.t - i * 0.014;
      if (t < 0) continue;
      const p = pointOnCurve(hub, node.bend, node, pulse.inbound ? 1 - t : t);
      const strength = 1 - i / 15;
      ctx.fillStyle = `rgba(${color}, ${strength * 0.9})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 0.8 + strength * 2.4, 0, TAU);
      ctx.fill();
      if (i === 0) {
        ctx.fillStyle = `rgba(${color}, 0.2)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 9, 0, TAU);
        ctx.fill();
      }
    }
  }

  function drawHub(hub) {
    const glow = ctx.createRadialGradient(hub.x, hub.y, 0, hub.x, hub.y, 125);
    glow.addColorStop(0, `rgba(139, 92, 246, ${0.42 + hubFlash * 0.2})`);
    glow.addColorStop(1, "rgba(139, 92, 246, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(hub.x - 125, hub.y - 125, 250, 250);

    ctx.save();
    ctx.translate(hub.x, hub.y);
    ctx.rotate(time * 0.15);
    ctx.setLineDash([3, 9]);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = `rgba(${CYAN}, 0.55)`;
    ctx.beginPath();
    ctx.arc(0, 0, 58, 0, TAU);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = "#12152c";
    ctx.strokeStyle = `rgba(${VIOLET}, 0.95)`;
    ctx.lineWidth = 1.5 + hubFlash * 1.5;
    ctx.beginPath();
    ctx.arc(hub.x, hub.y, 41, 0, TAU);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "600 21px Consolas, Menlo, monospace";
    ctx.textAlign = "center";
    ctx.fillText("</>", hub.x, hub.y + 1);
  }

  function drawNode(node) {
    ctx.font = '600 13px "Segoe UI", system-ui, sans-serif';
    const textWidth = ctx.measureText(node.label).width;
    const w = textWidth + 40;
    const h = 34;
    const x = node.x - w / 2;
    const y = node.y - h / 2;
    const active = Math.max(node.flash, node.near);

    ctx.save();
    ctx.shadowColor = `rgba(${CYAN}, ${active * 0.7})`;
    ctx.shadowBlur = active * 24;
    ctx.fillStyle = "#12172e";
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 17);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = `rgba(${CYAN}, ${0.3 + active * 0.7})`;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = `rgb(${CYAN})`;
    ctx.beginPath();
    ctx.arc(x + 16, node.y, 3, 0, TAU);
    ctx.fill();

    ctx.fillStyle = "#e2e8f0";
    ctx.textAlign = "left";
    ctx.fillText(node.label, x + 26, node.y + 0.5);
  }

  function draw(dt = 0) {
    if (!width || !height) return;
    const hub = layout(dt);
    ctx.clearRect(0, 0, width, height);
    ctx.textBaseline = "middle";
    drawDust();

    for (const node of nodes) {
      ctx.strokeStyle = `rgba(${VIOLET}, ${0.36 + Math.max(node.near, node.flash) * 0.5})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(hub.x, hub.y);
      ctx.quadraticCurveTo(node.bend.x, node.bend.y, node.x, node.y);
      ctx.stroke();
    }

    for (const pulse of pulses) drawPulse(pulse, hub);
    drawHub(hub);
    nodes.forEach(drawNode);
  }

  function tick(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    update(dt);
    draw(dt);
    frame = requestAnimationFrame(tick);
  }

  return {
    resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      // Fewer particles on phones keeps the graphic light.
      dust = width < 480 ? allDust.slice(0, 24) : allDust;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    },
    setPointer(point) {
      pointer = point;
    },
    setRunning(next) {
      if (next === running) return;
      running = next;
      cancelAnimationFrame(frame);
      if (running) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    },
    destroy() {
      cancelAnimationFrame(frame);
    },
  };
}
