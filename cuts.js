// Grab one frame at the size it's being shown. Keep playback independent.
function grab(source, item) {
  if (!source || reduced.matches) return null;
  const box = source.getBoundingClientRect();
  if (!box.width || !box.height) return null;

  let picture = source;
  if (source.tagName === "IFRAME" || (source.tagName === "VIDEO" && source.readyState < 2)) {
    picture = source.posterImage;
    if (!picture && item?.cover) {
      picture = new Image();
      picture.src = item.preview || item.cover;
    }
  }
  const w = picture?.naturalWidth || picture?.videoWidth;
  const h = picture?.naturalHeight || picture?.videoHeight;
  if (!w || !h) return null;

  const frame = document.createElement("canvas");
  frame.width = Math.min(1440, Math.round(box.width));
  frame.height = Math.round(frame.width * box.height / box.width);
  const ctx = frame.getContext("2d");
  const style = getComputedStyle(source);
  const scale = (style.objectFit === "cover" ? Math.max : Math.min)(frame.width/w, frame.height/h);
  const [x,y] = style.objectPosition.split(" ").map(n => parseFloat(n)/100);
  ctx.fillStyle = "#09090a";
  ctx.fillRect(0,0,frame.width,frame.height);
  ctx.drawImage(picture, (frame.width-w*scale)*x, (frame.height-h*scale)*y, w*scale, h*scale);
  return frame;
}

// Compare little patches. Prefer strong edges near the middle of the shot.
function subject(frame, reference) {
  const sample = document.createElement("canvas");
  sample.width = 72;
  sample.height = 48;
  const ctx = sample.getContext("2d");
  ctx.drawImage(frame,0,0,72,48);
  let pixels;
  try {
    pixels = ctx.getImageData(0,0,72,48).data;
  } catch {
    // A remote poster may not allow reading its pixels.
    return {x:.5, y:.5};
  }
  function light(i) {
    return (pixels[i] + pixels[i+1]*2 + pixels[i+2])/4;
  }
  let best = -Infinity;
  let point;
  for (let y=16; y<=32; y+=2) {
    for (let x=24; x<=48; x+=2) {
      let horizontal = 0, vertical = 0, brightness = 0;
      for (let j=y-3; j<=y+3; j++) {
        for (let i=x-3; i<=x+3; i++) {
          const k = 4*(j*72+i);
          horizontal += Math.abs(light(k)-light(k+4));
          vertical += Math.abs(light(k)-light(k+288));
          brightness += light(k);
        }
      }
      const angle = Math.atan2(vertical, horizontal);
      brightness /= 49;
      let score = Math.sqrt(horizontal+vertical) - Math.hypot(x-36,y-24)*1.2;
      if (reference?.angle != null) {
        score -= Math.abs(angle-reference.angle)*30 + Math.abs(brightness-reference.brightness)*.14;
      }
      if (score > best) {
        point = {x:x/72, y:y/48, angle, brightness};
        best = score;
      }
    }
  }
  return point;
}

// Push in, cut on the same point in the frame and pull back out.
function runCut(container, before, source, item) {
  const holder = container.id === "openStill" ? container.parentElement : container;
  const old = holder.querySelector("canvas.cut");
  if (old) old.remove();
  if (!before || reduced.matches || !source) return;
  const layer = document.createElement("canvas");
  layer.className = "cut";
  layer.setAttribute("aria-hidden","true");
  layer.width = Math.min(1440,source.clientWidth);
  layer.height = Math.round(layer.width*source.clientHeight/source.clientWidth);
  if (!layer.width || !layer.height) return;

  // Crop to the new window without stretching the old shot.
  const initial = before;
  before = document.createElement("canvas");
  before.width = layer.width;
  before.height = layer.height;
  const fit = Math.max(layer.width/initial.width, layer.height/initial.height);
  const w = initial.width*fit, h = initial.height*fit;
  before.getContext("2d").drawImage(initial,(layer.width-w)/2,(layer.height-h)/2,w,h);
  const ctx = layer.getContext("2d");
  ctx.drawImage(before,0,0);
  if (holder === container) holder.append(layer);
  else container.after(layer);

  // Hold the last frame briefly while the new photo or video loads.
  const timeout = setTimeout(() => layer.remove(), 850);
  function start() {
    if (!layer.isConnected) return;
    const after = grab(source, item);
    if (!after) return;
    clearTimeout(timeout);
    const a = subject(before);
    const b = subject(after, a);
    const startTime = performance.now();
    function paint(now) {
      const t = Math.min(1, (now-startTime)/440);
      if (t >= 1 || reduced.matches || !layer.isConnected) return layer.remove();
      const point = t < .5 ? a : b;
      const frame = t < .5 ? before : after;
      const push = Math.sin(t*Math.PI);
      const scale = 1 + .55*push;
      // Both subjects land in the centre at the cut.
      const dx = (.5-point.x*1.55)*push;
      const dy = (.5-point.y*1.55)*push;
      ctx.drawImage(frame,dx*layer.width,dy*layer.height,scale*layer.width,scale*layer.height);
      requestAnimationFrame(paint);
    }
    requestAnimationFrame(paint);
  }
  if (source.tagName === "IFRAME") {
    if (!source.posterImage) return layer.remove();
    if (source.posterImage.complete) start();
    else source.posterImage.onload = start;
  } else if (source.tagName === "VIDEO" && source.readyState < 2) {
    source.addEventListener("loadeddata", start, {once:true});
  } else if (source.tagName === "IMG" && !source.complete) {
    source.addEventListener("load", start, {once:true});
  } else start();
}
