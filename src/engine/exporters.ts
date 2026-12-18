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

async function loadPublicImageAsDataUrl(url: string): Promise<string | null> {
  try {
    if (url.startsWith('data:')) return url;
    const resp = await fetch(url);
    if (!resp.ok) return null;
    const blob = await resp.blob();
    return await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
      reader.onerror = () => reject(new Error('read error'));
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export async function exportPptxViva(draft: LessonDraft, blueprint: GeneratedBlueprint): Promise<void> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5 in
  pptx.author = 'VIVA Eventos · Plataforma de Treinamentos';
  pptx.company = 'VIVA Eventos';
  pptx.title = draft.topic || 'Treinamento VIVA Eventos';

  // Pré-carrega os 7 fundos oficiais do Modelo de Aula VIVA (por enquanto exclusivo para Jornada de Novos Franqueados)
  const useJornadaTemplate = draft.projectId === 'jornada';
  const templatePaths: Record<string, string> = {
    laranja: '/slide-templates/fundo-laranja.jpg',
    preto: '/slide-templates/fundo-preto.jpg',
    branco: '/slide-templates/fundo-branco.jpg',
    cartoes: '/slide-templates/quatro-cartoes.jpg',
    imagemTexto: '/slide-templates/imagem-e-texto.jpg',
    faixaLaranja: '/slide-templates/faixa-laranja.jpg',
    linhaTempo: '/slide-templates/linha-do-tempo.jpg',
  };
  const bgCache: Record<string, string | null> = {};
  if (useJornadaTemplate) {
    await Promise.all(
      Object.entries(templatePaths).map(async ([k, p]) => {
        bgCache[k] = await loadPublicImageAsDataUrl(p);
      })
    );
  }

  const total = blueprint.slides.length;

  for (const s of blueprint.slides) {
    const slide = pptx.addSlide();
    slide.addNotes(s.speakerNotes);

    const applyBg = (key: keyof typeof templatePaths, fallbackHex: string) => {
      const data = bgCache[key];
      if (data) {
        slide.background = { data };
      } else {
        slide.background = { color: fallbackHex };
      }
    };

    const addFooter = (dark: boolean) => {
      slide.addText(`${s.visualBadge}  ·  ${s.number} / ${total}`, {
        x: 0.75,
        y: 7.02,
        w: 11.8,
        h: 0.28,
        fontFace: 'Montserrat',
        fontSize: 9,
        bold: true,
        color: dark ? 'E4E4E7' : GRAY,
        align: 'right',
      });
    };

    // 1. CAPA e FECHAMENTO -> Fundo Laranja Oficial
    if (s.layout === 'cover' || s.layout === 'action_close') {
      applyBg('laranja', ORANGE);
      slide.addText(s.kicker, {
        x: 0.85,
        y: 1.55,
        w: 8.5,
        h: 0.35,
        fontFace: 'Montserrat',
        fontSize: 11,
        bold: true,
        color: 'FFE5D6',
      });
      slide.addText(s.title, {
        x: 0.85,
        y: 2.0,
        w: 10.6,
        h: 2.1,
        fontFace: 'Montserrat',
        fontSize: 36,
        bold: true,
        color: WHITE,
      });
      if (s.subtitle) {
        slide.addText(s.subtitle, {
          x: 0.85,
          y: 4.25,
          w: 9.8,
          h: 1.2,
          fontFace: 'Inter',
          fontSize: 16,
          color: 'FFF4ED',
        });
      }
      if (s.highlightBox) {
        slide.addText(s.highlightBox, {
          x: 0.85,
          y: 5.75,
          w: 10.2,
          h: 0.65,
          fontFace: 'Montserrat',
          fontSize: 13,
          bold: true,
          color: WHITE,
        });
      }
      addFooter(true);
      continue;
    }

    // 2. FAIXA LARANJA -> case_or_dilemma & roma
    if (s.layout === 'case_or_dilemma' || s.layout === 'roma') {
      applyBg('faixaLaranja', ORANGE);
      slide.addText(s.kicker, {
        x: 0.85,
        y: 0.75,
        w: 8.0,
        h: 0.3,
        fontFace: 'Montserrat',
        fontSize: 10,
        bold: true,
        color: 'FFE5D6',
      });
      slide.addText(s.title, {
        x: 0.85,
        y: 1.45,
        w: 10.4,
        h: 2.1,
        fontFace: 'Montserrat',
        fontSize: 30,
        bold: true,
        color: WHITE,
        valign: 'bottom',
      });
      if (s.subtitle) {
        slide.addText(s.subtitle, {
          x: 0.85,
          y: 4.35,
          w: 11.4,
          h: 1.5,
          fontFace: 'Inter',
          fontSize: 15,
          color: INK,
        });
      }
      if (s.highlightBox) {
        slide.addText(s.highlightBox, {
          x: 0.85,
          y: 5.95,
          w: 11.4,
          h: 0.65,
          fontFace: 'Montserrat',
          fontSize: 13,
          bold: true,
          color: ORANGE_DARK,
        });
      }
      addFooter(false);
      continue;
    }

    // 3. LINHA DO TEMPO -> steps
    if (s.layout === 'steps') {
      applyBg('linhaTempo', WHITE);
      slide.addText(s.kicker, {
        x: 0.9,
        y: 0.65,
        w: 8.0,
        h: 0.3,
        fontFace: 'Montserrat',
        fontSize: 10,
        bold: true,
        color: ORANGE_DARK,
      });
      slide.addText(s.title, {
        x: 0.9,
        y: 1.15,
        w: 10.2,
        h: 1.5,
        fontFace: 'Montserrat',
        fontSize: 28,
        bold: true,
        color: INK,
      });
      if (s.subtitle) {
        slide.addText(s.subtitle, {
          x: 0.9,
          y: 2.65,
          w: 10.2,
          h: 0.8,
          fontFace: 'Inter',
          fontSize: 13.5,
          color: GRAY,
        });
      }
      const items = (
        s.steps || (s.bullets || []).map((b, i) => ({ num: `0${i + 1}`, title: b, desc: '' }))
      ).slice(0, 4);
      const colW = 2.85;
      items.forEach((st, idx) => {
        const x = 0.75 + idx * 3.05;
        slide.addText(st.title, {
          x,
          y: 5.35,
          w: colW,
          h: 0.55,
          fontFace: 'Montserrat',
          fontSize: 12,
          bold: true,
          color: WHITE,
          align: 'center',
        });
        if (st.desc) {
          slide.addText(st.desc, {
            x,
            y: 5.92,
            w: colW,
            h: 0.9,
            fontFace: 'Inter',
            fontSize: 10.5,
            color: 'D4D4D8',
            align: 'center',
          });
        }
      });
      addFooter(true);
      continue;
    }

    // 4. CARTÕES ADAPTATIVOS (2, 3 ou 4 cartões — nunca deixa cartão vazio!) -> cards_3
    if (s.layout === 'cards_3') {
      const items = (
        s.steps || (s.bullets || []).map((b, i) => ({ num: `0${i + 1}`, title: b, desc: '' }))
      ).slice(0, 4);
      const count = Math.max(items.length, 1);
      const useStatic4Bg = useJornadaTemplate && count === 4;
      applyBg(useStatic4Bg ? 'cartoes' : 'branco', WHITE);

      slide.addText(s.title, {
        x: 0.75,
        y: 0.65,
        w: 10.2,
        h: 1.1,
        fontFace: 'Montserrat',
        fontSize: 24,
        bold: true,
        color: INK,
      });

      const cardColors = ['1E1E1E', 'FC6B08', '7D8085', '1E1E1E'];
      const gap = 0.28;
      const totalW = 11.8;
      const cardW = (totalW - gap * (count - 1)) / count;

      items.forEach((st, idx) => {
        const x = useStatic4Bg ? 0.92 + idx * 3.02 : 0.75 + idx * (cardW + gap);
        const w = useStatic4Bg ? 2.45 : cardW;
        if (!useStatic4Bg) {
          slide.addShape('roundRect', {
            x,
            y: 2.15,
            w,
            h: 4.1,
            fill: { color: cardColors[idx % cardColors.length] },
            rectRadius: 0.16,
          });
        }
        slide.addText(st.num || `0${idx + 1}`, {
          x: x + (useStatic4Bg ? 0 : 0.25),
          y: 2.55,
          w: w - (useStatic4Bg ? 0 : 0.5),
          h: 0.5,
          fontFace: 'Montserrat',
          fontSize: 20,
          bold: true,
          color: WHITE,
        });
        slide.addText(st.title, {
          x: x + (useStatic4Bg ? 0 : 0.25),
          y: 3.15,
          w: w - (useStatic4Bg ? 0 : 0.5),
          h: 0.85,
          fontFace: 'Montserrat',
          fontSize: 13.5,
          bold: true,
          color: WHITE,
        });
        if (st.desc) {
          slide.addText(st.desc, {
            x: x + (useStatic4Bg ? 0 : 0.25),
            y: 4.05,
            w: w - (useStatic4Bg ? 0 : 0.5),
            h: 1.85,
            fontFace: 'Inter',
            fontSize: 11.5,
            color: 'F4F4F5',
          });
        }
      });
      addFooter(false);
      continue;
    }

    // 5. IMAGEM E TEXTO -> story_photo (alterna entre composição dupla oficial e 1 foto limpa sobre fundo branco)
    if (s.layout === 'story_photo' && useJornadaTemplate && s.number % 2 === 0) {
      applyBg('imagemTexto', WHITE);
      const safeUrl = s.imageUrl?.includes('photo-1573497019940')
        ? 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80'
        : s.imageUrl;
      if (safeUrl) {
        const imgData = await loadPublicImageAsDataUrl(safeUrl);
        if (imgData) {
          slide.addImage({
            data: imgData,
            x: 0.92,
            y: 1.23,
            w: 3.08,
            h: 4.99,
            sizing: { type: 'cover', w: 3.08, h: 4.99 },
          });
        }
      }
      const secondaryUrl = safeUrl?.includes('photo-1552664730')
        ? 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80'
        : 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=80';
      const imgData2 = await loadPublicImageAsDataUrl(secondaryUrl);
      if (imgData2) {
        slide.addImage({
          data: imgData2,
          x: 4.24,
          y: 2.84,
          w: 3.03,
          h: 3.38,
          sizing: { type: 'cover', w: 3.03, h: 3.38 },
        });
      }
      slide.addText(s.title, {
        x: 4.24,
        y: 0.65,
        w: 6.4,
        h: 1.45,
        fontFace: 'Montserrat',
        fontSize: 23,
        bold: true,
        color: INK,
        valign: 'bottom',
      });
      if (s.subtitle) {
        slide.addText(s.subtitle, {
          x: 7.62,
          y: 2.88,
          w: 5.1,
          h: 2.5,
          fontFace: 'Inter',
          fontSize: 13.5,
          color: GRAY,
        });
      }
      if (s.highlightBox) {
        slide.addText(s.highlightBox, {
          x: 7.62,
          y: 5.45,
          w: 5.1,
          h: 0.75,
          fontFace: 'Montserrat',
          fontSize: 12,
          bold: true,
          color: ORANGE_DARK,
        });
      }
      addFooter(false);
      continue;
    }

    // 6. FUNDO PRETO -> activity & room_question
    if (s.layout === 'activity' || s.layout === 'room_question') {
      applyBg('preto', INK);
      slide.addText(s.kicker, {
        x: 0.9,
        y: 0.85,
        w: 8.0,
        h: 0.35,
        fontFace: 'Montserrat',
        fontSize: 10.5,
        bold: true,
        color: ORANGE,
      });
      if (s.layout === 'room_question') {
        slide.addText(s.title, {
          x: 1.4,
          y: 2.3,
          w: 10.5,
          h: 2.2,
          fontFace: 'Montserrat',
          fontSize: 32,
          bold: true,
          color: WHITE,
          align: 'center',
          valign: 'middle',
        });
        if (s.subtitle) {
          slide.addText(s.subtitle, {
            x: 1.8,
            y: 4.6,
            w: 9.7,
            h: 1.2,
            fontFace: 'Inter',
            fontSize: 15,
            color: 'D4D4D8',
            align: 'center',
          });
        }
      } else {
        slide.addText(s.title, {
          x: 0.9,
          y: 1.35,
          w: 10.6,
          h: 0.95,
          fontFace: 'Montserrat',
          fontSize: 26,
          bold: true,
          color: WHITE,
        });
        if (s.subtitle) {
          slide.addText(s.subtitle, {
            x: 0.9,
            y: 2.35,
            w: 10.6,
            h: 0.9,
            fontFace: 'Inter',
            fontSize: 13,
            color: 'E4E4E7',
          });
        }
        (s.steps || []).slice(0, 4).forEach((st, idx) => {
          const x = 0.9 + (idx % 2) * 5.85;
          const y = 3.45 + Math.floor(idx / 2) * 1.45;
          slide.addShape('roundRect', {
            x,
            y,
            w: 5.55,
            h: 1.25,
            fill: { color: '262626' },
            rectRadius: 0.12,
          });
          slide.addText(`${st.num || `0${idx + 1}`} · ${st.title}`, {
            x: x + 0.2,
            y: y + 0.14,
            w: 5.15,
            h: 0.35,
            fontFace: 'Montserrat',
            fontSize: 11.5,
            bold: true,
            color: ORANGE,
          });
          slide.addText(st.desc, {
            x: x + 0.2,
            y: y + 0.5,
            w: 5.15,
            h: 0.65,
            fontFace: 'Inter',
            fontSize: 10.5,
            color: WHITE,
          });
        });
      }
      addFooter(true);
      continue;
    }

    // 7. FUNDO BRANCO OFICIAL -> big_quote, hook, objections, mistakes e padrão
    applyBg('branco', WHITE);
    slide.addText(s.kicker, {
      x: 0.9,
      y: 0.85,
      w: 8.0,
      h: 0.3,
      fontFace: 'Montserrat',
      fontSize: 10,
      bold: true,
      color: ORANGE_DARK,
    });

    if (s.layout === 'big_quote') {
      slide.addText(`“${s.title}”`, {
        x: 1.4,
        y: 2.15,
        w: 10.5,
        h: 2.4,
        fontFace: 'Montserrat',
        fontSize: 32,
        bold: true,
        color: INK,
        align: 'center',
        valign: 'middle',
      });
      if (s.subtitle) {
        slide.addText(s.subtitle, {
          x: 2.0,
          y: 4.65,
          w: 9.3,
          h: 1.2,
          fontFace: 'Inter',
          fontSize: 15,
          color: GRAY,
          align: 'center',
        });
      }
    } else {
      const hasImg = Boolean(s.imageUrl);
      slide.addText(s.title, {
        x: 0.9,
        y: 1.3,
        w: hasImg ? 6.8 : 10.8,
        h: 1.0,
        fontFace: 'Montserrat',
        fontSize: 25,
        bold: true,
        color: INK,
      });
      if (s.subtitle) {
        slide.addText(s.subtitle, {
          x: 0.9,
          y: 2.4,
          w: hasImg ? 6.8 : 10.8,
          h: 1.15,
          fontFace: 'Inter',
          fontSize: 14,
          color: GRAY,
        });
      }
      if (s.bullets && s.bullets.length > 0) {
        s.bullets.slice(0, 4).forEach((b, idx) => {
          const y = 3.55 + idx * 0.72;
          slide.addText(`0${idx + 1}   ${b}`, {
            x: 0.9,
            y,
            w: hasImg ? 6.8 : 10.8,
            h: 0.6,
            fontFace: 'Inter',
            fontSize: 13,
            color: INK,
          });
        });
      }
      if (s.imageUrl) {
        const imgData = await loadPublicImageAsDataUrl(s.imageUrl);
        if (imgData) {
          slide.addImage({
            data: imgData,
            x: 8.1,
            y: 1.6,
            w: 4.5,
            h: 4.4,
            sizing: { type: 'cover', w: 4.5, h: 4.4 },
          });
        }
      }
    }
    addFooter(false);
  }

  const safeTitle = (draft.topic || 'Aula_VIVA')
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
