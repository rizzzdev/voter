import PDFDocument from 'pdfkit';

export interface BallotSlipVoter {
  fullName: string;
  userType: string;
  group: string | null;
  token: string | null;
}

const USER_TYPE_LABEL: Record<string, string> = {
  STUDENT: 'Murid',
  TEACHER: 'Guru',
  STAFF: 'Staf',
  OTHER: 'Lainnya'
};

export function ballotSlipsPdfFilename(electionId: string): string {
  return `surat-suara-${electionId}.pdf`;
}

// Satu surat suara = satu kartu berisi nama pemilih + token akses bilik suara digitalnya,
// disusun grid 2x5 (10 lembar per halaman A4) supaya bisa digunting dan dibagikan fisik ke
// tiap pemilih DPT. Sama seperti minutes-pdf.ts, tiap doc.text() diberi x & y eksplisit dan
// tinggi dihitung lebih dulu lewat heightOfString sebelum digambar — supaya nama pemilih yang
// panjang (wrap 2 baris) tidak menabrak token box di bawahnya.
export function generateBallotSlipsPdfBuffer(
  electionTitle: string,
  voters: BallotSlipVoter[],
  loginUrl: string
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 20 });
    const chunks: Buffer[] = [];
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const left = doc.page.margins.left;
    const top = doc.page.margins.top;
    const contentWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;
    const contentHeight = doc.page.height - doc.page.margins.top - doc.page.margins.bottom;

    const cols = 2;
    const rows = 5;
    const gap = 10;
    const cardWidth = (contentWidth - gap * (cols - 1)) / cols;
    const cardHeight = (contentHeight - gap * (rows - 1)) / rows;
    const perPage = cols * rows;

    if (voters.length === 0) {
      doc
        .font('Helvetica')
        .fontSize(11)
        .fillColor('#1a1a1a')
        .text('Tidak ada data pemilih pada DPT pemilihan ini.', left, top);
    }

    voters.forEach((voter, index) => {
      const posInPage = index % perPage;
      if (index > 0 && posInPage === 0) doc.addPage();

      const col = posInPage % cols;
      const row = Math.floor(posInPage / cols);
      const x = left + col * (cardWidth + gap);
      const y = top + row * (cardHeight + gap);

      drawSlip(doc, x, y, cardWidth, cardHeight, electionTitle, voter, loginUrl);
    });

    doc.end();
  });
}

const HEADER_LABEL = 'SURAT SUARA — KARTU TOKEN PEMILIHAN';

// Helvetica(-Bold) AFM: ascender = capHeight = 718/1000 em, descender = -207/1000 em. Token
// cuma berisi digit/tanda "—" (tidak ada descender), jadi tinggi glyph yang benar-benar
// tampak = capHeight, BUKAN heightOfString() (yang menghitung ascender+descender+lineGap
// penuh seolah-olah ada huruf berekor seperti "g"/"y"). Kalau dipusatkan pakai heightOfString,
// separuh ruang descender yang kosong itu ikut dianggap "isi", sehingga angkanya kelihatan
// nempel ke atas kotak dengan sisa napas menumpuk di bawah — persis bug yang dilaporkan.
// Baseline pdfkit untuk teks satu baris selalu di (y + ascender), independen dari lineGap.
function tokenTextYOffset(fontSize: number, boxHeight: number): number {
  const CAP_HEIGHT_RATIO = 0.718;
  return boxHeight / 2 - fontSize * (CAP_HEIGHT_RATIO / 2);
}

// Setiap elemen diukur lebih dulu (heightOfString) sebelum satu pun digambar, supaya
// tingginya bisa dijumlah dan seluruh blok bisa "diapungkan" ke tengah kartu secara vertikal.
// Ini menghindari sisa ruang kosong yang timbul kalau kontennya cuma ditumpuk rapat dari atas
// (kartu jadi terasa sesak di atas, kosong di bawah) — sekaligus jadi kesempatan memperbesar
// nama pemilih & token supaya lebih jelas dibaca/discan dari jarak, tanpa perlu menghitung
// ulang tinggi tiap baris secara manual saat elemennya berubah.
function drawSlip(
  doc: PDFKit.PDFDocument,
  x: number,
  y: number,
  w: number,
  h: number,
  electionTitle: string,
  voter: BallotSlipVoter,
  loginUrl: string
) {
  const pad = 10;
  const cx = x + pad;
  const cw = w - pad * 2;

  // Garis putus-putus sebagai panduan gunting
  doc.save();
  doc.dash(3, { space: 2 }).lineWidth(0.75).strokeColor('#a8a29e');
  doc.rect(x, y, w, h).stroke();
  doc.undash();
  doc.restore();

  const category = `${USER_TYPE_LABEL[voter.userType] || voter.userType}${voter.group ? ' • ' + voter.group : ''}`;
  const instruction = `Buka ${loginUrl} lalu masukkan token di atas untuk mulai memilih.`;
  const tokenText = voter.token || '—';
  const tokenBoxHeight = 30;
  const tokenFontSize = 20;

  const gap = { header: 4, title: 5, divider: 7, name: 4, category: 6, token: 7 };

  doc.font('Helvetica-Bold').fontSize(7);
  const headerHeight = doc.heightOfString(HEADER_LABEL, { width: cw });

  doc.font('Helvetica-Bold').fontSize(8);
  const titleHeight = doc.heightOfString(electionTitle, { width: cw });

  doc.font('Helvetica-Bold').fontSize(14);
  const nameHeight = doc.heightOfString(voter.fullName, { width: cw });

  doc.font('Helvetica').fontSize(7.5);
  const categoryHeight = doc.heightOfString(category, { width: cw });

  doc.font('Helvetica').fontSize(6);
  const instructionHeight = doc.heightOfString(instruction, { width: cw });

  const totalContentHeight =
    headerHeight + gap.header +
    titleHeight + gap.title +
    gap.divider +
    nameHeight + gap.name +
    categoryHeight + gap.category +
    tokenBoxHeight + gap.token +
    instructionHeight;

  // Diapungkan ke tengah — kalau kontennya lebih pendek dari tinggi kartu, sisa ruang terbagi
  // rata di atas & bawah alih-alih menumpuk di bawah. Di-clamp ke `pad` supaya kartu dengan
  // judul/nama yang sangat panjang tetap tidak menabrak garis potong di atas.
  let cy = y + Math.max(pad, (h - totalContentHeight) / 2);

  doc.font('Helvetica-Bold').fontSize(7).fillColor('#7c1d1d');
  doc.text(HEADER_LABEL, cx, cy, { width: cw, align: 'center' });
  cy += headerHeight + gap.header;

  doc.font('Helvetica-Bold').fontSize(8).fillColor('#1a1a1a');
  doc.text(electionTitle, cx, cy, { width: cw, align: 'center' });
  cy += titleHeight + gap.title;

  doc.moveTo(cx, cy).lineTo(cx + cw, cy).strokeColor('#e7e5e4').lineWidth(0.5).stroke();
  cy += gap.divider;

  doc.font('Helvetica-Bold').fontSize(14).fillColor('#1a1a1a');
  doc.text(voter.fullName, cx, cy, { width: cw });
  cy += nameHeight + gap.name;

  doc.font('Helvetica').fontSize(7.5).fillColor('#78716c');
  doc.text(category, cx, cy, { width: cw });
  cy += categoryHeight + gap.category;

  doc.roundedRect(cx, cy, cw, tokenBoxHeight, 5).fillAndStroke('#fdf2f2', '#7c1d1d');
  doc.font('Helvetica-Bold').fontSize(tokenFontSize).fillColor('#7c1d1d');
  doc.text(tokenText, cx, cy + tokenTextYOffset(tokenFontSize, tokenBoxHeight), {
    width: cw,
    align: 'center',
    characterSpacing: 2
  });
  cy += tokenBoxHeight + gap.token;

  doc.font('Helvetica').fontSize(6).fillColor('#78716c');
  doc.text(instruction, cx, cy, { width: cw, align: 'center' });
}
