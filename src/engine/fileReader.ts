import JSZip from 'jszip';

function decodeXmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const res = typeof reader.result === 'string' ? reader.result : '';
      const idx = res.indexOf(',');
      resolve(idx >= 0 ? res.slice(idx + 1) : res);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function extractDocxText(file: File): Promise<string> {
  const buf = await file.arrayBuffer();
  const zip = await JSZip.loadAsync(buf);
  const docXml = await zip.file('word/document.xml')?.async('string');
  if (!docXml) return '';
  const paragraphs = docXml.split(/<\/w:p>/g);
  const lines = paragraphs
    .map((p) => {
      const matches = p.match(/<w:t[^>]*>([^<]*)<\/w:t>/g) || [];
      return matches
        .map((m) => decodeXmlEntities(m.replace(/<[^>]+>/g, '')))
        .join('')
        .trim();
    })
    .filter(Boolean);
  return lines.join('\n');
}

async function extractPptxText(file: File): Promise<string> {
  const buf = await file.arrayBuffer();
  const zip = await JSZip.loadAsync(buf);
  const slideFiles = Object.keys(zip.files)
    .filter((name) => /^ppt\/slides\/slide\d+\.xml$/i.test(name))
    .sort((a, b) => {
      const na = Number(a.match(/slide(\d+)/i)?.[1] || 0);
      const nb = Number(b.match(/slide(\d+)/i)?.[1] || 0);
      return na - nb;
    });

  const parts: string[] = [];
  for (let i = 0; i < slideFiles.length; i++) {
    const xml = await zip.file(slideFiles[i])?.async('string');
    if (!xml) continue;
    const matches = xml.match(/<a:t[^>]*>([^<]*)<\/a:t>/g) || [];
    const text = matches
      .map((m) => decodeXmlEntities(m.replace(/<[^>]+>/g, '')))
      .join(' ')
      .replace(/\s{2,}/g, ' ')
      .trim();
    if (text) {
      parts.push(`[Slide ${i + 1}] ${text}`);
    }
  }
  return parts.join('\n');
}

async function extractViaGeminiMultimodal(file: File, apiKey: string): Promise<string> {
  if (!apiKey.trim()) return '';
  // Limite seguro de 12 MB para envio direto em base64
  if (file.size > 12 * 1024 * 1024) {
    return 'Arquivo acima de 12 MB (muito grande para leitura direta no navegador).';
  }
  const base64 = await fileToBase64(file);
  const mimeType =
    file.type ||
    (file.name.toLowerCase().endsWith('.pdf')
      ? 'application/pdf'
      : file.name.toLowerCase().endsWith('.mp3')
        ? 'audio/mp3'
        : file.name.toLowerCase().endsWith('.m4a')
          ? 'audio/mp4'
          : 'application/octet-stream');

  const models = ['gemini-3-flash-preview', 'gemini-flash-latest', 'gemini-3.1-flash-lite'];
  for (const model of models) {
    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey.trim())}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: 'Extraia TODO o conteúdo técnico, regras, processos, passos, exemplos e pontos-chave deste arquivo em português claro e estruturado para servir de base a um treinamento corporativo. Não invente nada que não esteja no arquivo.',
                },
                {
                  inlineData: {
                    mimeType,
                    data: base64,
                  },
                },
              ],
            },
          ],
        }),
      }
    );
    if (resp.ok) {
      const data = await resp.json();
      const out = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (out) return String(out).trim();
    }
  }
  return '';
}

/**
 * Extrai o conteúdo textual real de arquivos enviados pelo professor:
 * .pptx, .docx, .txt, .md, .csv (leitura local instantânea) e .pdf / áudio / imagem (via Gemini).
 */
export async function extractTextFromUploadedFile(
  file: File,
  apiKey?: string
): Promise<{ text: string; kind: 'documento' | 'audio' | 'planilha' | 'imagem' }> {
  const lower = file.name.toLowerCase();
  let kind: 'documento' | 'audio' | 'planilha' | 'imagem' = 'documento';
  let raw = '';

  try {
    if (lower.endsWith('.pptx')) {
      kind = 'documento';
      raw = await extractPptxText(file);
    } else if (lower.endsWith('.docx')) {
      kind = 'documento';
      raw = await extractDocxText(file);
    } else if (lower.endsWith('.txt') || lower.endsWith('.md') || lower.endsWith('.csv')) {
      kind = lower.endsWith('.csv') ? 'planilha' : 'documento';
      raw = await file.text();
    } else if (
      lower.endsWith('.pdf') ||
      file.type.startsWith('image/') ||
      file.type.startsWith('audio/') ||
      lower.endsWith('.mp3') ||
      lower.endsWith('.m4a') ||
      lower.endsWith('.wav')
    ) {
      kind =
        file.type.startsWith('audio/') || /\.(mp3|m4a|wav)$/i.test(lower)
          ? 'audio'
          : file.type.startsWith('image/')
            ? 'imagem'
            : 'documento';
      if (apiKey && apiKey.trim()) {
        raw = await extractViaGeminiMultimodal(file, apiKey);
      }
    }
  } catch {
    raw = '';
  }

  const cleaned = raw.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  // Limita a 12.000 caracteres por arquivo para manter velocidade e caber no banco
  return {
    text: cleaned.slice(0, 12000),
    kind,
  };
}
