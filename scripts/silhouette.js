/**
 * =========================================================================
 * TYPOGRAPHIC SILHOUETTE PORTRAIT (silhouette.js)
 * Full-screen / Hero-scale scroll-driven typographic portrait.
 * As user scrolls, ambient words assemble into Glen's silhouette,
 * then seamlessly cross-fade into the real photograph portrait.
 * Inspired by Nana Amoako (https://www.nanaamoako.com/).
 * =========================================================================
 */

class TypographicSilhouette {
  constructor(canvasId, options = {}) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    this.options = Object.assign({
      silhouetteSrc: 'assets/images/user-silhouette.jpg',
      portraitSrc: 'assets/images/user-portrait.jpg'
    }, options);

    this.config = window.PORTFOLIO_CONFIG || {};
    this.academicWords = (this.config.traits && this.config.traits.academicTechnical) || [];
    this.personalWords = (this.config.traits && this.config.traits.personalCharacter) || [];
    this.allWords = [...this.academicWords, ...this.personalWords];

    if (this.allWords.length === 0) {
      this.academicWords = [
        "Analytical", "Logical", "Innovative", "Inquisitive", "Tech-savvy",
        "Problem-solving", "Research-oriented", "Detail-oriented", "Computational",
        "Algorithmic", "Critical-thinking", "Data-driven", "Methodical", "Adaptable", "Collaborative"
      ];
      this.personalWords = [
        "Ambitious", "Curious", "Persistent", "Resilient", "Independent",
        "Strategic", "Creative", "Introspective", "Visionary", "Determined",
        "Romantic", "Thoughtful", "Open-minded", "Growth-oriented", "Passionate"
      ];
      this.allWords = [...this.academicWords, ...this.personalWords];
    }

    this.silhouetteImg = new Image();
    this.silhouetteLoaded = false;
    this.silhouetteMaskData = null;

    this.isHovering = false;
    this.mousePos = { x: -1000, y: -1000 };
    this.currentMouse = { x: -1000, y: -1000 };

    this.scrollProgress = 0; // 0.0 to 1.0 driven by hero scroll track
    this.cachedWords = [];
    this.bustPath = null;
    this.animating = false;

    // Elements
    this.photoLayer = document.getElementById('heroPhotoLayer');
    this.scrollPrompt = document.getElementById('heroScrollPrompt');

    this.init();
  }

  init() {
    this.setupEvents();
    this.loadSilhouetteImage();

    requestAnimationFrame(() => {
      this.resize();
    });
  }

  loadSilhouetteImage() {
    this.silhouetteImg.onload = () => {
      this.silhouetteLoaded = true;
      this.buildMaskData();
      this.buildSilhouetteAndWords();
      this.render();
    };
    this.silhouetteImg.onerror = () => {
      this.silhouetteLoaded = false;
      this.buildSilhouetteAndWords();
      this.render();
    };
    this.silhouetteImg.src = this.options.silhouetteSrc;
  }

  buildMaskData() {
    if (!this.silhouetteLoaded || this.silhouetteImg.naturalWidth === 0) return;

    const offW = 240;
    const offH = Math.round(offW * (this.silhouetteImg.naturalHeight / this.silhouetteImg.naturalWidth));
    const offCanvas = document.createElement('canvas');
    offCanvas.width = offW;
    offCanvas.height = offH;
    const offCtx = offCanvas.getContext('2d');
    offCtx.drawImage(this.silhouetteImg, 0, 0, offW, offH);

    this.silhouetteMaskData = {
      width: offW,
      height: offH,
      data: offCtx.getImageData(0, 0, offW, offH).data
    };
  }

  setupEvents() {
    window.addEventListener('resize', () => this.resize());

    if (this.canvas.parentElement) {
      const ro = new ResizeObserver(() => {
        this.resize();
      });
      ro.observe(this.canvas.parentElement);
    }

    // Interactive mouse movement for spotlight
    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.canvas.width / rect.width;
      const scaleY = this.canvas.height / rect.height;
      this.mousePos = {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY
      };
      this.isHovering = true;
      this.startAnimationLoop();
    });

    this.canvas.addEventListener('mouseenter', () => {
      this.isHovering = true;
      this.startAnimationLoop();
    });

    this.canvas.addEventListener('mouseleave', () => {
      this.isHovering = false;
      this.mousePos = { x: -1000, y: -1000 };
      this.startAnimationLoop();
    });

    // Theme changes observer
    const observer = new MutationObserver(() => {
      this.render();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  setScrollProgress(progress) {
    this.scrollProgress = Math.min(1, Math.max(0, progress));

    // Cross-fade with real portrait photo
    if (this.photoLayer) {
      if (this.scrollProgress < 0.42) {
        this.photoLayer.style.opacity = '0';
        this.canvas.style.opacity = '1';
      } else if (this.scrollProgress >= 0.42 && this.scrollProgress <= 0.78) {
        const photoFade = (this.scrollProgress - 0.42) / 0.36;
        this.photoLayer.style.opacity = photoFade.toFixed(3);
        this.canvas.style.opacity = Math.max(0, 1 - photoFade * 1.15).toFixed(3);
      } else {
        this.photoLayer.style.opacity = '1';
        this.canvas.style.opacity = '0';
      }
    }

    // Scroll prompt fade out
    if (this.scrollPrompt) {
      this.scrollPrompt.style.opacity = this.scrollProgress > 0.08 ? '0' : '0.8';
    }

    this.render();
  }

  startAnimationLoop() {
    if (this.animating) return;
    this.animating = true;

    const tick = () => {
      const mouseDx = this.mousePos.x - this.currentMouse.x;
      const mouseDy = this.mousePos.y - this.currentMouse.y;
      this.currentMouse.x += mouseDx * 0.18;
      this.currentMouse.y += mouseDy * 0.18;

      this.render();

      const mouseMoving = Math.abs(mouseDx) > 0.5 || Math.abs(mouseDy) > 0.5;
      if (mouseMoving || this.isHovering) {
        requestAnimationFrame(tick);
      } else {
        this.animating = false;
      }
    };

    requestAnimationFrame(tick);
  }

  getSilhouetteBbox(cssW, cssH) {
    const imgAspect = 896 / 1200; // ratio of user-silhouette.jpg
    const fitH = Math.min(cssH * 0.85, 750);
    const fitW = fitH * imgAspect;
    const offsetX = Math.max(cssW * 0.52, cssW - fitW - Math.max(40, cssW * 0.07));
    const offsetY = (cssH - fitH) * 0.50;
    return { offsetX, offsetY, fitW, fitH };
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    // Position and size the photo layer to match the silhouette bbox in CSS pixels
    if (this.photoLayer) {
      const { offsetX, offsetY, fitW, fitH } = this.getSilhouetteBbox(rect.width, rect.height);
      this.photoLayer.style.width = `${Math.round(fitW)}px`;
      this.photoLayer.style.height = `${Math.round(fitH)}px`;
      this.photoLayer.style.left = `${Math.round(offsetX)}px`;
      this.photoLayer.style.top = `${Math.round(offsetY)}px`;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const newWidth = Math.round(rect.width * dpr);
    const newHeight = Math.round(rect.height * dpr);

    if (this.canvas.width !== newWidth || this.canvas.height !== newHeight) {
      this.canvas.width = newWidth;
      this.canvas.height = newHeight;
      this.buildSilhouetteAndWords();
    }
    this.render();
  }

  isPointInSilhouetteMask(centerX, centerY, w, h) {
    const rect = this.canvas.getBoundingClientRect();
    const cssW = rect.width || (w / 2);
    const cssH = rect.height || (h / 2);
    const scale = w / cssW;

    const { offsetX, offsetY, fitW, fitH } = this.getSilhouetteBbox(cssW, cssH);
    const cOffsetX = offsetX * scale;
    const cOffsetY = offsetY * scale;
    const cFitW = fitW * scale;
    const cFitH = fitH * scale;

    if (this.silhouetteMaskData) {
      if (
        centerX >= cOffsetX &&
        centerX <= cOffsetX + cFitW &&
        centerY >= cOffsetY &&
        centerY <= cOffsetY + cFitH
      ) {
        const normX = (centerX - cOffsetX) / cFitW;
        const normY = (centerY - cOffsetY) / cFitH;

        const mx = Math.floor(normX * this.silhouetteMaskData.width);
        const my = Math.floor(normY * this.silhouetteMaskData.height);

        if (mx >= 0 && mx < this.silhouetteMaskData.width && my >= 0 && my < this.silhouetteMaskData.height) {
          const idx = (my * this.silhouetteMaskData.width + mx) * 4;
          const r = this.silhouetteMaskData.data[idx];
          const g = this.silhouetteMaskData.data[idx + 1];
          const b = this.silhouetteMaskData.data[idx + 2];
          const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
          // In user-silhouette.jpg, dark figure is < 125 on white background
          return luminance < 125;
        }
      }
      return false;
    }

    // Fallback vector bust if image is still loading
    if (!this.bustPath) {
      this.bustPath = this.createFallbackBustPath(w, h);
    }
    return this.ctx.isPointInPath(this.bustPath, centerX, centerY);
  }

  createFallbackBustPath(w, h) {
    const p = new Path2D();
    p.moveTo(0, h * 1.02);
    p.bezierCurveTo(w * 0.05, h * 0.88, w * 0.12, h * 0.76, w * 0.22, h * 0.70);
    p.bezierCurveTo(w * 0.30, h * 0.65, w * 0.38, h * 0.61, w * 0.40, h * 0.54);
    p.bezierCurveTo(w * 0.40, h * 0.50, w * 0.39, h * 0.46, w * 0.37, h * 0.42);
    p.bezierCurveTo(w * 0.33, h * 0.39, w * 0.30, h * 0.33, w * 0.31, h * 0.27);
    p.bezierCurveTo(w * 0.30, h * 0.17, w * 0.36, h * 0.08, w * 0.45, h * 0.06);
    p.bezierCurveTo(w * 0.50, h * 0.05, w * 0.55, h * 0.05, w * 0.60, h * 0.07);
    p.bezierCurveTo(w * 0.69, h * 0.10, w * 0.72, h * 0.20, w * 0.70, h * 0.28);
    p.bezierCurveTo(w * 0.70, h * 0.34, w * 0.68, h * 0.39, w * 0.64, h * 0.42);
    p.bezierCurveTo(w * 0.62, h * 0.46, w * 0.61, h * 0.50, w * 0.61, h * 0.54);
    p.bezierCurveTo(w * 0.63, h * 0.61, w * 0.71, h * 0.65, w * 0.79, h * 0.70);
    p.bezierCurveTo(w * 0.89, h * 0.76, w * 0.95, h * 0.88, w * 1.02, h * 1.02);
    p.lineTo(w * 1.02, h * 1.05);
    p.lineTo(-w * 0.02, h * 1.05);
    p.closePath();
    return p;
  }

  buildSilhouetteAndWords() {
    const w = this.canvas.width;
    const h = this.canvas.height;
    if (w === 0 || h === 0) return;

    this.cachedWords = [];
    const ctx = this.ctx;

    // Organic typography density across the stage
    const baseFontSize = Math.max(Math.round(w * 0.011), 13);
    const lineHeight = baseFontSize * 1.55;

    const numRows = Math.ceil(h / lineHeight) + 2;
    let wordIdx = 0;

    for (let row = 0; row < numRows; row++) {
      const y = row * lineHeight;
      let x = (row % 2 === 0 ? 0 : -baseFontSize * 2.5);

      while (x < w + 140) {
        const word = this.allWords[wordIdx % this.allWords.length];
        const isAcademic = this.academicWords.includes(word);
        wordIdx++;

        ctx.font = `600 ${baseFontSize}px 'Plus Jakarta Sans', sans-serif`;
        const estWidth = ctx.measureText(word).width;
        const testX = x + estWidth / 2;
        const testY = y;

        const isInside = this.isPointInSilhouetteMask(testX, testY, w, h);

        let finalFontSize = baseFontSize;
        let fontFamily = "'Plus Jakarta Sans', sans-serif";
        let fontWeight = '500';

        if (isInside) {
          const isKeyTrait = ["Analytical", "Innovative", "Visionary", "Creative", "Algorithmic", "Strategic"].includes(word);
          finalFontSize = isKeyTrait ? Math.round(baseFontSize * 1.15) : baseFontSize;
          fontFamily = "'Syne', sans-serif";
          fontWeight = '800';
        }

        ctx.font = `${fontWeight} ${finalFontSize}px ${fontFamily}`;
        const measuredWidth = ctx.measureText(word).width;

        this.cachedWords.push({
          text: word,
          x: x,
          y: y,
          width: measuredWidth,
          centerX: x + measuredWidth / 2,
          centerY: y,
          isInside: isInside,
          isAcademic: isAcademic,
          fontSize: finalFontSize,
          fontInside: `800 ${finalFontSize}px 'Syne', sans-serif`,
          fontOutside: `500 ${baseFontSize}px 'Plus Jakarta Sans', sans-serif`
        });

        const spacing = isInside ? finalFontSize * 0.7 : baseFontSize * 1.05;
        x += measuredWidth + spacing;
      }
    }
  }

  render() {
    if (!this.canvas || this.canvas.width === 0) return;

    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    ctx.clearRect(0, 0, w, h);

    // Scroll morph progression (0 at top, 1 when progress >= 0.38)
    const morphProgress = Math.min(1, Math.max(0, this.scrollProgress / 0.38));

    // Spotlight gradient
    const mx = this.currentMouse.x;
    const my = this.currentMouse.y;
    const hasSpotlight = mx > -100 && my > -100;

    if (hasSpotlight) {
      const spotRadius = Math.max(200, w * 0.45);
      const spotGrad = ctx.createRadialGradient(mx, my, 0, mx, my, spotRadius);
      if (isDark) {
        spotGrad.addColorStop(0, 'rgba(59, 130, 246, 0.16)');
        spotGrad.addColorStop(0.5, 'rgba(16, 185, 129, 0.06)');
        spotGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        spotGrad.addColorStop(0, 'rgba(59, 130, 246, 0.12)');
        spotGrad.addColorStop(0.5, 'rgba(16, 185, 129, 0.05)');
        spotGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }
      ctx.fillStyle = spotGrad;
      ctx.fillRect(0, 0, w, h);
    }

    if (this.cachedWords.length === 0) {
      this.buildSilhouetteAndWords();
    }

    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    const spotRadius = Math.max(200, w * 0.45);

    for (let i = 0; i < this.cachedWords.length; i++) {
      const item = this.cachedWords[i];

      let spotlightFactor = 0;
      if (hasSpotlight) {
        const dx = item.centerX - mx;
        const dy = item.centerY - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < spotRadius) {
          spotlightFactor = Math.pow(1 - dist / spotRadius, 1.8);
        }
      }

      if (item.isInside) {
        // === INSIDE GLEN'S SILHOUETTE ===
        // Becomes prominent and vibrant as user scrolls down!
        ctx.font = morphProgress > 0.25 ? item.fontInside : item.fontOutside;

        if (isDark) {
          if (item.isAcademic) {
            ctx.fillStyle = spotlightFactor > 0.3 ? '#34d399' : '#10b981';
          } else {
            ctx.fillStyle = spotlightFactor > 0.3 ? '#93c5fd' : '#60a5fa';
          }
          if (spotlightFactor > 0.6) ctx.fillStyle = '#ffffff';

          // Opacity rises with morph progress: 0.35 -> 0.98
          const baseAlpha = 0.35 + morphProgress * 0.63;
          ctx.globalAlpha = Math.min(1, baseAlpha + spotlightFactor * 0.1);
        } else {
          // Light Mode
          if (item.isAcademic) {
            ctx.fillStyle = spotlightFactor > 0.3 ? '#047857' : '#065f46';
          } else {
            ctx.fillStyle = spotlightFactor > 0.3 ? '#1d4ed8' : '#1e40af';
          }
          if (spotlightFactor > 0.6) ctx.fillStyle = '#0a0a0c';

          const baseAlpha = 0.32 + morphProgress * 0.66;
          ctx.globalAlpha = Math.min(1, baseAlpha + spotlightFactor * 0.1);
        }
      } else {
        // === OUTSIDE SILHOUETTE: Ambient Words ===
        // High ambient presence initially (0.22), then drops to very subtle (0.02) as silhouette forms!
        ctx.font = item.fontOutside;

        if (isDark) {
          ctx.fillStyle = item.isAcademic ? '#a7f3d0' : '#bfdbfe';
          const ambientAlpha = Math.max(0.02, 0.22 - morphProgress * 0.20);
          ctx.globalAlpha = ambientAlpha + spotlightFactor * 0.45;
        } else {
          ctx.fillStyle = item.isAcademic ? '#065f46' : '#1e3a8a';
          const ambientAlpha = Math.max(0.02, 0.20 - morphProgress * 0.18);
          ctx.globalAlpha = ambientAlpha + spotlightFactor * 0.40;
        }
      }

      ctx.fillText(item.text, item.x, item.y);
    }

    ctx.restore();
  }
}

// Global initialization helper
window.TypographicSilhouette = TypographicSilhouette;
