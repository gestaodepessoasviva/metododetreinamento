import PptxGenJS from 'pptxgenjs';
import { GeneratedBlueprint, LessonDraft } from '../types/viva';
import { getProjectConfig } from './pedagogicalEngine';

const ORANGE = 'FC5B00';
const ORANGE_DARK = 'C84500';
const INK = '1A1A1A';
const GRAY = '75767A';
const CREAM = 'FAF8F5';
const WHITE = 'FFFFFF';
const SOFT_ORANGE = 'FFF1E8';
const SOFT_RED = 'FDECEA';
const SOFT_GREEN = 'E8F5E9';
const GREEN_TEXT = '2E7D32';
const RED_TEXT = 'C62828';

/**
 * Gera uma ilustração vetorial/editorial em PNG (Canvas 2D) para compor os slides com visual rico
 * respeitando estritamente a paleta do Brandbook oficial da VIVA Eventos.
 */
function renderEditorialGraphicDataUrl(
  variant: 'cover' | 'hook' | 'roma' | 'activity' | 'action'
): string | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 720;
  canvas.height = 540;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (variant === 'cover') {
    // Composicao grafica moderna sobre fundo laranja (circulos translúcidos + trilha de jornada)
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.beginPath();
    ctx.arc(540, 120, 220, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(26,26,26,0.14)';
    ctx.beginPath();
    ctx.arc(620, 460, 180, 0, Math.PI * 2);
    ctx.fill();

    // Arco de jornada (4 marcos)
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 5;
    ctx.setLineDash([10, 10]);
    ctx.beginPath();
    ctx.moveTo(110, 410);
    ctx.bezierCurveTo(220, 260, 420, 320, 580, 130);
    ctx.stroke();
    ctx.setLineDash([]);

    const pts = [
      { x: 110, y: 410, lbl: '01' },
      { x: 265, y: 310, lbl: '02' },
      { x: 430, y: 245, lbl: '03' },
      { x: 580, y: 130, lbl: 'ROMA' },
    ];
    pts.forEach((p, idx) => {
      ctx.fillStyle = idx === 3 ? '#1A1A1A' : '#FFFFFF';
      ctx.beginPath();
      ctx.arc(p.x, p.y, idx === 3 ? 42 : 24, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = idx === 3 ? '#FFFFFF' : '#FC5B00';
      ctx.font = idx === 3 ? 'bold 18px Montserrat, sans-serif' : 'bold 16px Montserrat, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.lbl, p.x, p.y);
    });
  } else if (variant === 'hook') {
    // Grafico de contraste: 80% fala do professor vs 20% protagonismo -> virada
    ctx.fillStyle = '#FAF8F5';
    ctx.beginPath();
    ctx.roundRect(24, 24, 672, 492, 28);
    ctx.fill();

    ctx.fillStyle = '#1A1A1A';
    ctx.font = 'bold 22px Montserrat, sans-serif';
    ctx.fillText('Atenção vs. Protagonismo Real', 64, 84);

    // Barra 1 (Passiva)
    ctx.fillStyle = '#75767A';
    ctx.font = '600 17px Inter, sans-serif';
    ctx.fillText('Modelo Passivo (só ouvir case)', 64, 160);
    ctx.fillStyle = '#E5E3DF';
    ctx.beginPath();
    ctx.roundRect(64, 178, 590, 46, 12);
    ctx.fill();
    ctx.fillStyle = '#75767A';
    ctx.beginPath();
    ctx.roundRect(64, 178, 130, 46, 12);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 16px Inter, sans-serif';
    ctx.fillText('Baixa ação', 84, 207);

    // Barra 2 (Ativa VIVA)
    ctx.fillStyle = '#1A1A1A';
    ctx.font = '600 17px Inter, sans-serif';
    ctx.fillText('Modelo Universidade VIVA (decidir + produzir)', 64, 290);
    ctx.fillStyle = '#FFF1E8';
    ctx.beginPath();
    ctx.roundRect(64, 308, 590, 54, 14);
    ctx.fill();
    ctx.fillStyle = '#FC5B00';
    ctx.beginPath();
    ctx.roundRect(64, 308, 515, 54, 14);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 18px Montserrat, sans-serif';
    ctx.fillText('Protagonismo + Transferência para a rotina', 86, 341);

    // Selo inferior
    ctx.fillStyle = '#1A1A1A';
    ctx.beginPath();
    ctx.roundRect(64, 408, 590, 74, 16);
    ctx.fill();
    ctx.fillStyle = '#FC5B00';
    ctx.font = 'bold 18px Montserrat, sans-serif';
    ctx.fillText('VIRADA DE CHAVE', 90, 438);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '500 16px Inter, sans-serif';
    ctx.fillText('Quem trabalha mais durante a aula é quem aprende mais.', 90, 465);
  } else if (variant === 'roma') {
    // Alvo visual ROMA + 3 aneis
    ctx.fillStyle = '#FFF1E8';
    ctx.beginPath();
    ctx.arc(360, 270, 220, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFD7BF';
    ctx.beginPath();
    ctx.arc(360, 270, 150, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FC5B00';
    ctx.beginPath();
    ctx.arc(360, 270, 86, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 30px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('ROMA', 360, 260);
    ctx.font = '600 14px Inter, sans-serif';
    ctx.fillText('DESTINO REAL', 360, 290);

    // Labels ao redor
    ctx.fillStyle = '#1A1A1A';
    ctx.font = 'bold 16px Montserrat, sans-serif';
    ctx.fillText('01 · PASSOS CLAROS', 360, 78);
    ctx.fillText('02 · PRÁTICA ATIVA', 130, 468);
    ctx.fillText('03 · 1ª AÇÃO EM 48H', 585, 468);
  } else if (variant === 'activity') {
    // Timer visual 30 min + 3 pilares (Decidir, Produzir, Debriefing)
    ctx.fillStyle = '#1A1A1A';
    ctx.beginPath();
    ctx.roundRect(24, 24, 672, 492, 28);
    ctx.fill();

    ctx.fillStyle = '#FC5B00';
    ctx.font = '800 20px Montserrat, sans-serif';
    ctx.fillText('LABORATÓRIO DE PROTAGONISMO', 60, 84);

    const cards = [
      { n: '1', t: 'DECIDIR', d: 'Turma escolhe antes da resposta pronta' },
      { n: '2', t: 'PRODUZIR', d: 'Entregável concreto em grupos' },
      { n: '3', t: 'DEBRIEFING', d: 'Feedback por critério + aplicação' },
    ];
    cards.forEach((c, i) => {
      const y = 128 + i * 118;
      ctx.fillStyle = '#2B2B2B';
      ctx.beginPath();
      ctx.roundRect(60, y, 600, 96, 16);
      ctx.fill();

      ctx.fillStyle = '#FC5B00';
      ctx.beginPath();
      ctx.arc(112, y + 48, 26, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 20px Montserrat, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(c.n, 112, y + 48);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 20px Montserrat, sans-serif';
      ctx.fillText(c.t, 160, y + 36);
      ctx.fillStyle = '#D1D1D6';
      ctx.font = '400 16px Inter, sans-serif';
      ctx.fillText(c.d, 160, y + 66);
    });
  } else {
    // Action close 48h badge
    ctx.fillStyle = '#FC5B00';
    ctx.beginPath();
    ctx.roundRect(40, 40, 640, 460, 32);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 96px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('48h', 360, 210);

    ctx.font = '700 24px Montserrat, sans-serif';
    ctx.fillText('PRIMEIRA AÇÃO PRÁTICA', 360, 315);

    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.font = '500 18px Inter, sans-serif';
    ctx.fillText('Da formação à prática real · Universidade VIVA', 360, 370);
  }

  return canvas.toDataURL('image/png');
}

function addVivaHeaderFooter(
  slide: PptxGenJS.Slide,
  kicker: string,
  slideNum: number,
  totalSlides: number,
  darkMode = false
) {
  // Brandbook rule: "VIVA" bold + "EVENTOS" abaixo; branco sobre laranja/preto, laranja sobre branco/creme
  slide.addText('VIVA', {
    x: 0.55,
    y: 0.3,
    w: 1.1,
    h: 0.3,
    fontFace: 'Montserrat',
    fontSize: 15,
    bold: true,
    color: darkMode ? WHITE : ORANGE,
    margin: 0,
  });
  slide.addText('TREINAMENTOS', {
    x: 0.55,
    y: 0.54,
    w: 1.6,
    h: 0.18,
    fontFace: 'Inter',
    fontSize: 7,
    bold: true,
    charSpacing: 1.5,
    color: darkMode ? 'D1D1D6' : GRAY,
    margin: 0,
  });

  // Kicker pill
  slide.addText(kicker.toUpperCase(), {
    x: 2.1,
    y: 0.35,
    w: 9.2,
    h: 0.32,
    fontFace: 'Inter',
    fontSize: 9.5,
    bold: true,
    charSpacing: 1.2,
    color: darkMode ? 'FFD7BF' : ORANGE,
    align: 'right',
  });

  // Top subtle divider
  slide.addShape('line', {
    x: 0.55,
    y: 0.82,
    w: 12.23,
    h: 0,
    line: { color: darkMode ? '333333' : 'E6E2DC', width: 1 },
  });

  // Footer
  slide.addText('VIVA Eventos', {
    x: 0.55,
    y: 7.02,
    w: 8,
    h: 0.25,
    fontFace: 'Inter',
    fontSize: 8.5,
    color: darkMode ? 'A1A1AA' : GRAY,
  });

  slide.addText(`${slideNum} / ${totalSlides}`, {
    x: 11.4,
    y: 7.02,
    w: 1.38,
    h: 0.25,
    fontFace: 'Montserrat',
    fontSize: 9,
    bold: true,
    color: darkMode ? WHITE : ORANGE,
    align: 'right',
  });
}

export async function exportPptxViva(draft: LessonDraft, blueprint: GeneratedBlueprint): Promise<void> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5 in
  pptx.author = 'Universidade VIVA · Plataforma IA';
  pptx.company = 'VIVA Eventos';
  pptx.title = draft.topic || 'Treinamento Universidade VIVA';

  const total = blueprint.slides.length;

  for (const s of blueprint.slides) {
    const slide = pptx.addSlide();
    slide.addNotes(s.speakerNotes);

    if (s.layout === 'cover') {
      // Fundo Laranja VIVA oficial (#FC5B00) com logo branca (regra do Brandbook)
      slide.background = { color: ORANGE };

      const img = renderEditorialGraphicDataUrl('cover');
      if (img) {
        slide.addImage({ data: img, x: 7.5, y: 0.9, w: 5.5, h: 4.12 });
      }

      // Logo branca sobre laranja
      slide.addText('VIVA', {
        x: 0.75,
        y: 0.65,
        w: 2.2,
        h: 0.55,
        fontFace: 'Montserrat',
        fontSize: 28,
        bold: true,
        color: WHITE,
      });
      slide.addText('UNIVERSIDADE', {
        x: 0.77,
        y: 1.12,
        w: 2.5,
        h: 0.25,
        fontFace: 'Inter',
        fontSize: 10,
        bold: true,
        charSpacing: 3,
        color: 'FFE5D6',
      });

      // Kicker badge
      slide.addShape('roundRect', {
        x: 0.75,
        y: 2.1,
        w: 6.2,
        h: 0.42,
        fill: { color: INK },
        rectRadius: 0.15,
      });
      slide.addText(s.kicker, {
        x: 0.9,
        y: 2.15,
        w: 5.9,
        h: 0.32,
        fontFace: 'Inter',
        fontSize: 10,
        bold: true,
        color: WHITE,
      });

      slide.addText(s.title, {
        x: 0.75,
        y: 2.7,
        w: 6.7,
        h: 2.2,
        fontFace: 'Montserrat',
        fontSize: 30,
        bold: true,
        color: WHITE,
        valign: 'top',
      });

      if (s.subtitle) {
        slide.addText(s.subtitle, {
          x: 0.75,
          y: 5.25,
          w: 7.2,
          h: 0.7,
          fontFace: 'Inter',
          fontSize: 13,
          color: 'FFF4ED',
        });
      }

      slide.addText('Da formação à formatura, VIVA a melhor fase da sua vida.', {
        x: 0.75,
        y: 6.75,
        w: 11.5,
        h: 0.35,
        fontFace: 'Montserrat',
        fontSize: 11,
        bold: true,
        color: 'FFE5D6',
      });
      continue;
    }

    if (s.layout === 'hook') {
      slide.background = { color: WHITE };
      addVivaHeaderFooter(slide, s.kicker, s.number, total);

      slide.addText(s.title, {
        x: 0.6,
        y: 1.15,
        w: 6.2,
        h: 2.1,
        fontFace: 'Montserrat',
        fontSize: 25,
        bold: true,
        color: INK,
      });

      if (s.subtitle) {
        slide.addShape('roundRect', {
          x: 0.6,
          y: 3.45,
          w: 6.1,
          h: 1.55,
          fill: { color: CREAM },
          line: { color: ORANGE, width: 1.5 },
          rectRadius: 0.12,
        });
        slide.addText('VOZ REAL DO PÚBLICO', {
          x: 0.85,
          y: 3.6,
          w: 5.6,
          h: 0.28,
          fontFace: 'Inter',
          fontSize: 9,
          bold: true,
          color: ORANGE,
        });
        slide.addText(s.subtitle, {
          x: 0.85,
          y: 3.9,
          w: 5.6,
          h: 1.0,
          fontFace: 'Inter',
          fontSize: 12.5,
          italic: true,
          color: INK,
        });
      }

      if (s.highlightBox) {
        slide.addShape('roundRect', {
          x: 0.6,
          y: 5.3,
          w: 6.1,
          h: 1.15,
          fill: { color: INK },
          rectRadius: 0.12,
        });
        slide.addText(s.highlightBox, {
          x: 0.85,
          y: 5.45,
          w: 5.6,
          h: 0.85,
          fontFace: 'Inter',
          fontSize: 12.5,
          bold: true,
          color: WHITE,
          valign: 'middle',
        });
      }

      const img = renderEditorialGraphicDataUrl('hook');
      if (img) {
        slide.addImage({ data: img, x: 7.0, y: 1.25, w: 5.75, h: 4.3 });
      }
      continue;
    }

    if (s.layout === 'roma') {
      slide.background = { color: CREAM };
      addVivaHeaderFooter(slide, s.kicker, s.number, total);

      slide.addText(s.title, {
        x: 0.6,
        y: 1.1,
        w: 6.8,
        h: 0.8,
        fontFace: 'Montserrat',
        fontSize: 24,
        bold: true,
        color: INK,
      });

      slide.addShape('roundRect', {
        x: 0.6,
        y: 2.0,
        w: 6.7,
        h: 1.85,
        fill: { color: ORANGE },
        rectRadius: 0.16,
      });
      slide.addText('NOSSO DESTINO (ROMA)', {
        x: 0.88,
        y: 2.18,
        w: 6.1,
        h: 0.28,
        fontFace: 'Inter',
        fontSize: 9.5,
        bold: true,
        color: 'FFE5D6',
      });
      slide.addText(s.subtitle || '', {
        x: 0.88,
        y: 2.5,
        w: 6.15,
        h: 1.2,
        fontFace: 'Montserrat',
        fontSize: 16.5,
        bold: true,
        color: WHITE,
      });

      (s.bullets || []).forEach((b, i) => {
        const y = 4.18 + i * 0.82;
        slide.addShape('roundRect', {
          x: 0.6,
          y,
          w: 6.7,
          h: 0.66,
          fill: { color: WHITE },
          line: { color: 'E6E2DC', width: 1 },
          rectRadius: 0.1,
        });
        slide.addText(`0${i + 1}`, {
          x: 0.78,
          y: y + 0.15,
          w: 0.45,
          h: 0.36,
          fontFace: 'Montserrat',
          fontSize: 12,
          bold: true,
          color: ORANGE,
        });
        slide.addText(b, {
          x: 1.3,
          y: y + 0.12,
          w: 5.8,
          h: 0.44,
          fontFace: 'Inter',
          fontSize: 12,
          color: INK,
          valign: 'middle',
        });
      });

      const img = renderEditorialGraphicDataUrl('roma');
      if (img) {
        slide.addImage({ data: img, x: 7.55, y: 1.35, w: 5.2, h: 3.9 });
      }
      continue;
    }

    if (s.layout === 'contrast') {
      slide.background = { color: WHITE };
      addVivaHeaderFooter(slide, s.kicker, s.number, total);

      slide.addText(s.title, {
        x: 0.6,
        y: 1.05,
        w: 12.1,
        h: 0.85,
        fontFace: 'Montserrat',
        fontSize: 22,
        bold: true,
        color: INK,
      });

      // Left card (Passivo / Errado)
      slide.addShape('roundRect', {
        x: 0.6,
        y: 2.1,
        w: 5.85,
        h: 4.55,
        fill: { color: SOFT_RED },
        line: { color: 'F2C6C2', width: 1 },
        rectRadius: 0.16,
      });
      slide.addText(s.leftColumn?.heading || 'O que evitar', {
        x: 0.9,
        y: 2.35,
        w: 5.2,
        h: 0.45,
        fontFace: 'Montserrat',
        fontSize: 17,
        bold: true,
        color: RED_TEXT,
      });
      (s.leftColumn?.items || []).forEach((it, idx) => {
        slide.addText(`✕  ${it}`, {
          x: 0.9,
          y: 2.98 + idx * 0.82,
          w: 5.25,
          h: 0.72,
          fontFace: 'Inter',
          fontSize: 13,
          color: INK,
          valign: 'top',
        });
      });

      // Right card (Ativo / VIVA)
      slide.addShape('roundRect', {
        x: 6.85,
        y: 2.1,
        w: 5.88,
        h: 4.55,
        fill: { color: SOFT_GREEN },
        line: { color: 'B9E2BE', width: 1.2 },
        rectRadius: 0.16,
      });
      slide.addText(s.rightColumn?.heading || 'Jeito VIVA', {
        x: 7.15,
        y: 2.35,
        w: 5.3,
        h: 0.45,
        fontFace: 'Montserrat',
        fontSize: 17,
        bold: true,
        color: GREEN_TEXT,
      });
      (s.rightColumn?.items || []).forEach((it, idx) => {
        slide.addText(`✓  ${it}`, {
          x: 7.15,
          y: 2.98 + idx * 0.82,
          w: 5.3,
          h: 0.72,
          fontFace: 'Inter',
          fontSize: 13,
          bold: true,
          color: INK,
          valign: 'top',
        });
      });
      continue;
    }

    if (s.layout === 'steps') {
      slide.background = { color: CREAM };
      addVivaHeaderFooter(slide, s.kicker, s.number, total);

      slide.addText(s.title, {
        x: 0.6,
        y: 1.05,
        w: 12.1,
        h: 0.75,
        fontFace: 'Montserrat',
        fontSize: 24,
        bold: true,
        color: INK,
      });

      const list = (s.steps || []).slice(0, 4);
      const colW = (12.1 - (list.length - 1) * 0.25) / Math.max(list.length, 1);

      list.forEach((st, idx) => {
        const x = 0.6 + idx * (colW + 0.25);
        slide.addShape('roundRect', {
          x,
          y: 2.05,
          w: colW,
          h: 4.55,
          fill: { color: WHITE },
          line: { color: idx === 0 ? ORANGE : 'E6E2DC', width: idx === 0 ? 1.8 : 1 },
          rectRadius: 0.16,
        });

        slide.addShape('ellipse', {
          x: x + 0.22,
          y: 2.3,
          w: 0.62,
          h: 0.62,
          fill: { color: ORANGE },
        });
        slide.addText(st.num, {
          x: x + 0.22,
          y: 2.3,
          w: 0.62,
          h: 0.62,
          fontFace: 'Montserrat',
          fontSize: 14,
          bold: true,
          color: WHITE,
          align: 'center',
          valign: 'middle',
        });

        slide.addText(st.title, {
          x: x + 0.22,
          y: 3.12,
          w: colW - 0.44,
          h: 1.0,
          fontFace: 'Montserrat',
          fontSize: 14.5,
          bold: true,
          color: INK,
        });

        slide.addText(st.desc, {
          x: x + 0.22,
          y: 4.22,
          w: colW - 0.44,
          h: 2.15,
          fontFace: 'Inter',
          fontSize: 11.5,
          color: GRAY,
        });
      });
      continue;
    }

    if (s.layout === 'activity') {
      slide.background = { color: INK };
      addVivaHeaderFooter(slide, s.kicker, s.number, total, true);

      slide.addText(s.title, {
        x: 0.6,
        y: 1.05,
        w: 6.7,
        h: 0.9,
        fontFace: 'Montserrat',
        fontSize: 23,
        bold: true,
        color: WHITE,
      });

      if (s.subtitle) {
        slide.addText(s.subtitle, {
          x: 0.6,
          y: 1.98,
          w: 6.6,
          h: 1.05,
          fontFace: 'Inter',
          fontSize: 12,
          color: 'E4E4E7',
        });
      }

      (s.steps || []).slice(0, 4).forEach((st, idx) => {
        const y = 3.15 + idx * 0.78;
        slide.addShape('roundRect', {
          x: 0.6,
          y,
          w: 6.65,
          h: 0.66,
          fill: { color: '262626' },
          rectRadius: 0.1,
        });
        slide.addText(st.title, {
          x: 0.8,
          y: y + 0.06,
          w: 6.25,
          h: 0.25,
          fontFace: 'Montserrat',
          fontSize: 10.5,
          bold: true,
          color: ORANGE,
        });
        slide.addText(st.desc, {
          x: 0.8,
          y: y + 0.3,
          w: 6.25,
          h: 0.32,
          fontFace: 'Inter',
          fontSize: 10,
          color: WHITE,
        });
      });

      const img = renderEditorialGraphicDataUrl('activity');
      if (img) {
        slide.addImage({ data: img, x: 7.55, y: 1.25, w: 5.2, h: 3.9 });
      }

      if (s.highlightBox) {
        slide.addShape('roundRect', {
          x: 7.55,
          y: 5.4,
          w: 5.2,
          h: 1.05,
          fill: { color: ORANGE },
          rectRadius: 0.14,
        });
        slide.addText(s.highlightBox, {
          x: 7.78,
          y: 5.52,
          w: 4.75,
          h: 0.82,
          fontFace: 'Inter',
          fontSize: 11,
          bold: true,
          color: WHITE,
          valign: 'middle',
        });
      }
      continue;
    }

    if (s.layout === 'action_close') {
      slide.background = { color: CREAM };
      addVivaHeaderFooter(slide, s.kicker, s.number, total);

      slide.addText(s.title, {
        x: 0.6,
        y: 1.05,
        w: 7.1,
        h: 0.9,
        fontFace: 'Montserrat',
        fontSize: 25,
        bold: true,
        color: INK,
      });

      slide.addShape('roundRect', {
        x: 0.6,
        y: 2.05,
        w: 7.1,
        h: 1.55,
        fill: { color: WHITE },
        line: { color: ORANGE, width: 2 },
        rectRadius: 0.16,
      });
      slide.addText(s.subtitle || '', {
        x: 0.88,
        y: 2.22,
        w: 6.55,
        h: 1.22,
        fontFace: 'Inter',
        fontSize: 14,
        bold: true,
        color: INK,
        valign: 'middle',
      });

      (s.bullets || []).forEach((b, idx) => {
        slide.addText(`▸  ${b}`, {
          x: 0.65,
          y: 3.88 + idx * 0.68,
          w: 7.0,
          h: 0.58,
          fontFace: 'Inter',
          fontSize: 12,
          color: GRAY,
        });
      });

      if (s.highlightBox) {
        slide.addShape('roundRect', {
          x: 0.6,
          y: 6.0,
          w: 7.1,
          h: 0.72,
          fill: { color: INK },
          rectRadius: 0.12,
        });
        slide.addText(s.highlightBox, {
          x: 0.85,
          y: 6.1,
          w: 6.6,
          h: 0.52,
          fontFace: 'Montserrat',
          fontSize: 11.5,
          bold: true,
          color: WHITE,
          valign: 'middle',
        });
      }

      const img = renderEditorialGraphicDataUrl('action');
      if (img) {
        slide.addImage({ data: img, x: 8.0, y: 1.45, w: 4.75, h: 3.55 });
      }
      continue;
    }

    // Default clean VIVA layout (case_or_dilemma, objections, mistakes)
    slide.background = { color: WHITE };
    addVivaHeaderFooter(slide, s.kicker, s.number, total);

    slide.addText(s.title, {
      x: 0.6,
      y: 1.08,
      w: 12.1,
      h: 0.85,
      fontFace: 'Montserrat',
      fontSize: 23,
      bold: true,
      color: INK,
    });

    if (s.subtitle) {
      slide.addShape('roundRect', {
        x: 0.6,
        y: 2.1,
        w: 12.1,
        h: 2.6,
        fill: { color: CREAM },
        line: { color: 'E6E2DC', width: 1 },
        rectRadius: 0.16,
      });
      slide.addText(s.subtitle, {
        x: 0.95,
        y: 2.35,
        w: 11.4,
        h: 2.1,
        fontFace: 'Inter',
        fontSize: 15.5,
        color: INK,
        valign: 'middle',
      });
    }

    if (s.bullets && s.bullets.length > 0) {
      s.bullets.forEach((b, idx) => {
        const y = 2.1 + idx * 1.05;
        slide.addShape('roundRect', {
          x: 0.6,
          y,
          w: 12.1,
          h: 0.88,
          fill: { color: idx % 2 === 0 ? CREAM : SOFT_ORANGE },
          rectRadius: 0.12,
        });
        slide.addText(`0${idx + 1}`, {
          x: 0.82,
          y: y + 0.2,
          w: 0.5,
          h: 0.45,
          fontFace: 'Montserrat',
          fontSize: 14,
          bold: true,
          color: ORANGE_DARK,
        });
        slide.addText(b, {
          x: 1.4,
          y: y + 0.14,
          w: 11.0,
          h: 0.6,
          fontFace: 'Inter',
          fontSize: 13,
          color: INK,
          valign: 'middle',
        });
      });
    }

    if (s.highlightBox) {
      slide.addShape('roundRect', {
        x: 0.6,
        y: 5.55,
        w: s.imageUrl ? 7.4 : 12.1,
        h: 1.0,
        fill: { color: INK },
        rectRadius: 0.14,
      });
      slide.addText(s.highlightBox, {
        x: 0.9,
        y: 5.7,
        w: s.imageUrl ? 6.8 : 11.5,
        h: 0.7,
        fontFace: 'Inter',
        fontSize: 12.5,
        bold: true,
        color: WHITE,
        valign: 'middle',
      });
    }

    if (s.imageUrl) {
      slide.addImage({
        data: s.imageUrl,
        x: 8.35,
        y: 1.45,
        w: 4.4,
        h: 4.9,
        sizing: { type: 'contain', w: 4.4, h: 4.9 },
      });
    }
  }

  const safeTitle = (draft.topic || 'Aula_Universidade_VIVA')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .slice(0, 40);

  await pptx.writeFile({ fileName: `VIVA_${safeTitle}.pptx` });
}

function downloadHtmlAsWord(filename: string, title: string, bodyHtml: string) {
  const fullHtml = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8" />
<title>${title}</title>
<style>
  body { font-family: 'Segoe UI', Arial, sans-serif; color: #1A1A1A; max-width: 820px; margin: 28px auto; line-height: 1.55; }
  .header { border-bottom: 4px solid #FC5B00; padding-bottom: 14px; margin-bottom: 22px; }
  .brand { color: #FC5B00; font-weight: 800; font-size: 13px; letter-spacing: 1.5px; text-transform: uppercase; }
  h1 { font-size: 24px; margin: 6px 0 4px; color: #1A1A1A; }
  h2 { font-size: 16px; margin-top: 24px; color: #FC5B00; border-left: 4px solid #FC5B00; padding-left: 10px; }
  .box { background: #FAF8F5; border: 1px solid #E5E0D8; border-radius: 8px; padding: 14px 16px; margin: 12px 0; }
  table { width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 13px; }
  th { background: #1A1A1A; color: #FFFFFF; text-align: left; padding: 9px 10px; }
  td { border: 1px solid #E2DFD9; padding: 8px 10px; vertical-align: top; }
  .tag { display: inline-block; background: #FFF1E8; color: #C84500; font-weight: 700; font-size: 11px; padding: 2px 8px; border-radius: 99px; }
</style>
</head>
<body>
${bodyHtml}
</body>
</html>`;

  const blob = new Blob(['\ufeff', fullHtml], { type: 'application/msword;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function getSafeFileTitle(topic: string): string {
  return (topic || 'Treinamento_VIVA')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 50) || 'Treinamento_VIVA';
}

export function exportPlanoDeAulaDoc(draft: LessonDraft, blueprint: GeneratedBlueprint) {
  const project = getProjectConfig(draft.projectId);
  const safeTitle = getSafeFileTitle(draft.topic);
  const realAudience = draft.avatarDemographics.trim() || project.audience;
  const modalityLabel =
    draft.projectId === 'outro' && draft.customModality ? draft.customModality : project.modality;

  const html = `
  <div class="header">
    <div class="brand">VIVA EVENTOS · PLANO DE AULA E ATIVIDADE</div>
    <h1>${draft.topic || 'Treinamento VIVA'}</h1>
    <div><strong>Programa:</strong> ${project.shortName} · <strong>Modalidade:</strong> ${modalityLabel} · <strong>Área:</strong> ${draft.area || 'Não informada'} · <strong>Duração:</strong> ${blueprint.totalMinutes} min</div>
  </div>

  <div class="box">
    <strong>Objetivo / Destino do Treinamento (ROMA):</strong><br/>
    ${blueprint.refinedRoma}
  </div>

  <h2>1. Público e Foco do Avatar</h2>
  <p><strong>Público real:</strong> ${realAudience}</p>
  <p><strong>Principal reclamação:</strong> ${draft.avatarMainComplaint || 'Não informada'}</p>
  <p><strong>Dores mapeadas:</strong></p>
  <ul>${draft.avatarPostIts
    .filter((p) => p.kind === 'dor' && p.text.trim())
    .slice(0, 10)
    .map((p) => `<li>${p.text}${p.focus ? ' <span class="tag">Foco</span>' : ''}</li>`)
    .join('')}</ul>

  <h2>2. Guia da Atividade Prática (Integrado ao Plano)</h2>
  <div class="box">
    <strong>${blueprint.primaryMechanic.name}</strong> (${blueprint.primaryMechanic.durationMinutes} min)<br/>
    ${blueprint.primaryMechanic.vivaTranslation}
  </div>
  ${draft.aiGeneratedActivity?.preparation ? `<p><strong>Preparação do professor antes do encontro:</strong> ${draft.aiGeneratedActivity.preparation}</p>` : ''}
  ${draft.aiGeneratedActivity?.participantCommand ? `<div class="box"><strong>Comando pronto aos participantes (para falar ou projetar):</strong><br/>“${draft.aiGeneratedActivity.participantCommand}”</div>` : ''}
  ${draft.aiGeneratedActivity?.readyMaterial ? `<div class="box"><strong>Material / Perguntas / Cenário pronto da atividade:</strong><br/>${draft.aiGeneratedActivity.readyMaterial.replace(/\n/g, '<br/>')}</div>` : ''}
  <p><strong>Passo a passo executável da atividade:</strong></p>
  <ol>${blueprint.primaryMechanic.steps.map((st) => `<li>${st}</li>`).join('')}</ol>
  <p><strong>O que o participante produz/testa ao final:</strong> ${draft.aiGeneratedActivity?.deliverable || blueprint.primaryMechanic.evidenceProduced || draft.learningEvidence}</p>
  <p><strong>Cuidado na condução e Plano B:</strong> ${blueprint.primaryMechanic.antiPassiveWarning}</p>
  <p><strong>Perguntas para rodada de aprendizados:</strong></p>
  <ul>${blueprint.primaryMechanic.debriefingQuestions.map((q) => `<li>${q}</li>`).join('')}</ul>

  <h2>3. Matriz Pedagógica (Etapa × Tempo × Objetivo × Evidência)</h2>
  <table>
    <thead><tr><th>Etapa</th><th>Min</th><th>Objetivo</th><th>Ação / Evidência</th></tr></thead>
    <tbody>
      ${blueprint.timeline
        .map(
          (t) =>
            `<tr><td><strong>${t.title}</strong></td><td>${t.minutes} min</td><td>${t.objective}</td><td>${t.keyAction}</td></tr>`
        )
        .join('')}
    </tbody>
  </table>

  <h2>4. Passo a Passo até a ROMA</h2>
  <ol>${draft.stepsToRoma.map((s) => `<li><strong>${s.title}:</strong> ${s.detail}</li>`).join('')}</ol>

  <h2>5. Gatilhos Narrativos Justificados</h2>
  <ul>${blueprint.selectedTriggers
    .map((tr) => `<li><strong>${tr.name}</strong> (${tr.whereToApply}): ${tr.justification}</li>`)
    .join('')}</ul>

  <h2>6. Primeira Ação Prática (Encerramento)</h2>
  <div class="box">${blueprint.firstPracticalAction}</div>

  <h2>7. Checklist de Rastreabilidade e Verificação de Fatos</h2>
  <ul>${blueprint.factCheckList
    .map((f) => `<li><strong>[${f.status.toUpperCase()}]</strong> ${f.item}</li>`)
    .join('')}</ul>
  `;

  downloadHtmlAsWord(
    `Plano_de_Aula_${safeTitle}.doc`,
    `Plano de Aula — ${draft.topic || 'Treinamento VIVA'}`,
    html
  );
}

export function exportRoteiroFacilitadorDoc(draft: LessonDraft, blueprint: GeneratedBlueprint) {
  const project = getProjectConfig(draft.projectId);
  const safeTitle = getSafeFileTitle(draft.topic);
  const realAudience = draft.avatarDemographics.trim() || project.audience;
  const html = `
  <div class="header">
    <div class="brand">VIVA EVENTOS · ROTEIRO DO FACILITADOR</div>
    <h1>${draft.topic || 'Treinamento VIVA'}</h1>
    <div><strong>Facilitador(es):</strong> ${draft.facilitators.map((f) => f.name).filter(Boolean).join(' · ') || 'Não informado'} · <strong>Público:</strong> ${realAudience} · <strong>Duração:</strong> ${blueprint.totalMinutes} min</div>
  </div>

  <div class="box">
    <strong>Tom de condução VIVA:</strong> Descontraído, simples, leve e profissional (sem formalidade engessada).
    ${draft.conductionGuidance ? `<br/><strong>Orientação especial:</strong> ${draft.conductionGuidance}` : ''}
  </div>

  <h2>1. Sequência Slide a Slide (100% alinhada ao PPT)</h2>
  <table>
    <thead><tr><th>Slide</th><th>Min</th><th>O que aparece no PPT</th><th>Fala-guia do Facilitador</th></tr></thead>
    <tbody>
      ${blueprint.slides
        .map(
          (s) =>
            `<tr><td><strong>#${s.number}</strong></td><td>${s.minutes} min</td><td><strong>${s.title}</strong>${s.subtitle ? `<br/><em>${s.subtitle}</em>` : ''}</td><td>${s.speakerNotes}</td></tr>`
        )
        .join('')}
    </tbody>
  </table>

  <h2>2. Condução da Atividade Prática (${blueprint.primaryMechanic.name})</h2>
  <div class="box">
    ${blueprint.primaryMechanic.vivaTranslation}<br/><br/>
    <strong>Ao final da prática:</strong> ${draft.aiGeneratedActivity?.deliverable || blueprint.primaryMechanic.evidenceProduced || draft.learningEvidence}
  </div>
  ${draft.aiGeneratedActivity?.participantCommand ? `<p><strong>Comando pronto para falar à turma:</strong> “${draft.aiGeneratedActivity.participantCommand}”</p>` : ''}
  ${draft.aiGeneratedActivity?.readyMaterial ? `<div class="box"><strong>Material / Perguntas / Cenário da atividade:</strong><br/>${draft.aiGeneratedActivity.readyMaterial.replace(/\n/g, '<br/>')}</div>` : ''}
  <ol>${blueprint.primaryMechanic.steps.map((st) => `<li>${st}</li>`).join('')}</ol>
  <p><strong>Perguntas para rodada de aprendizados:</strong></p>
  <ul>${blueprint.primaryMechanic.debriefingQuestions.map((q) => `<li>${q}</li>`).join('')}</ul>

  <h2>3. Encerramento e Próximo Passo</h2>
  <div class="box">
    <strong>Retome o objetivo:</strong> ${blueprint.refinedRoma}<br/><br/>
    <strong>Próximo passo prático:</strong> ${blueprint.firstPracticalAction}
  </div>
  <p style="font-size:12px;color:#75767A;">Programa: ${project.shortName}</p>
  `;

  downloadHtmlAsWord(
    `Roteiro_Facilitador_${safeTitle}.doc`,
    `Roteiro do Facilitador — ${draft.topic || 'Treinamento VIVA'}`,
    html
  );
}

export function exportGuiaAtividadeDoc(draft: LessonDraft, blueprint: GeneratedBlueprint) {
  const mec = blueprint.primaryMechanic;
  const html = `
  <div class="header">
    <div class="brand">UNIVERSIDADE VIVA · GUIA DA ATIVIDADE EXECUTÁVEL</div>
    <h1>${mec.name}</h1>
    <div><strong>Aula:</strong> ${draft.topic} · <strong>Duração:</strong> ${mec.durationMinutes} min · <strong>Interação:</strong> ${draft.interactionModes.join(', ') || 'Grupos pequenos'}</div>
  </div>

  <div class="box">
    <strong>Objetivo Observável (Evidência de Protagonismo):</strong><br/>
    ${draft.learningEvidence || mec.evidenceProduced}
  </div>

  <h2>1. Como a Atividade Acontece na Prática</h2>
  <p>${mec.vivaTranslation}</p>

  <h2>2. Passo a Passo Cronometrado</h2>
  <ol>${mec.steps.map((s) => `<li>${s}</li>`).join('')}</ol>

  <h2>3. Alerta Anti-Passividade (O que NÃO fazer)</h2>
  <div class="box" style="border-color:#FC5B00;background:#FFF1E8;">
    ${mec.antiPassiveWarning}
  </div>

  <h2>4. Perguntas de Debriefing</h2>
  <ul>${mec.debriefingQuestions.map((q) => `<li>${q}</li>`).join('')}</ul>

  <h2>5. Materiais Complementares Previstos</h2>
  <ul>${(draft.complementaryMaterials.length > 0 ? draft.complementaryMaterials : ['Cartão simples no Google Meet / Chat']).map((m) => `<li>${m}</li>`).join('')}</ul>
  `;

  downloadHtmlAsWord('VIVA_Guia_Atividade_Pratica.doc', 'Guia da Atividade — Universidade VIVA', html);
}
