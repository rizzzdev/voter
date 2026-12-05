import PDFDocument from 'pdfkit';
import type { ElectionTallyReport } from '$lib/modules';

const STATUS_LABEL: Record<string, string> = {
  DRAFT: 'Draf',
  ACTIVE: 'Sedang Berlangsung',
  PAUSED: 'Dijeda',
  CLOSED: 'Selesai / Ditutup',
  ARCHIVED: 'Diarsipkan'
};

function formatDate(date: Date): string {
  return date.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Jakarta'
  });
}

export function minutesPdfFilename(electionId: string): string {
  return `berita-acara-pemilihan-${electionId}.pdf`;
}

interface TextOpts {
  fontSize?: number;
  bold?: boolean;
  align?: 'left' | 'center' | 'right';
  color?: string;
}

// Satu-satunya tempat yang merangkai dokumen PDF berita acara — dipakai baik oleh
// PrismaReportAdapter (data DB asli) maupun MockReportAdapter (tally in-memory).
//
// PENTING: setiap doc.text() di sini SELALU diberi x & y eksplisit, dan posisi vertikal (y)
// dikelola manual lewat variabel lokal — tidak pernah mengandalkan cursor otomatis pdfkit
// (doc.y / doc.moveDown). Versi sebelumnya mencampur pemanggilan doc.text() dengan x eksplisit
// (untuk kolom tabel) dan tanpa x (mengalir bebas), yang membuat pdfkit "mengingat" x eksplisit
// terakhir sebagai posisi alir default berikutnya — akibatnya konten sesudah tabel melompat ke
// kanan dan bertumpuk dengan tabel (persis bug yang dilaporkan: "Rekapitulasi Partisipasi
// Pemilih" nyangkut di sebelah kanan, tabel Suara/Persentase floating terpisah). Fix ini
// menghitung tinggi setiap baris lebih dulu via heightOfString sebelum digambar, supaya teks
// yang wrap ke banyak baris tidak menimpa baris berikutnya, dan halaman baru dibuat otomatis
// kalau konten meluap (penting untuk daftar byGroup yang bisa panjang).
export function generateMinutesPdfBuffer(tally: ElectionTallyReport): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 56 });
    const chunks: Buffer[] = [];
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const left = doc.page.margins.left;
    const right = doc.page.width - doc.page.margins.right;
    const contentWidth = right - left;
    const bottom = doc.page.height - doc.page.margins.bottom;
    let y = doc.page.margins.top;

    function ensureSpace(height: number) {
      if (y + height > bottom) {
        doc.addPage();
        y = doc.page.margins.top;
      }
    }

    // Menggambar satu blok teks pada (x, y saat ini), lalu mengembalikan tingginya —
    // tidak pernah membaca/menulis doc.x/doc.y implisit.
    function drawText(str: string, x: number, width: number, opts: TextOpts = {}): number {
      const { fontSize = 9, bold = false, align = 'left', color = '#1a1a1a' } = opts;
      doc.font(bold ? 'Helvetica-Bold' : 'Helvetica').fontSize(fontSize).fillColor(color);
      const height = doc.heightOfString(str, { width, align });
      ensureSpace(height);
      doc.text(str, x, y, { width, align, lineBreak: true });
      return height;
    }

    function line(str: string, opts: TextOpts = {}, gapAfter = 3) {
      y += drawText(str, left, contentWidth, opts) + gapAfter;
    }

    // ===== Kop =====
    line('BERITA ACARA HASIL PEMILIHAN', { fontSize: 16, bold: true, align: 'center' }, 4);
    const nomorBerita = `BA/PEMILU/${tally.generatedAt.getFullYear()}/${tally.electionId.slice(0, 8).toUpperCase()}`;
    line(`Nomor: ${nomorBerita}`, { fontSize: 10, align: 'center' }, 20);

    // ===== Info Pemilihan =====
    line(tally.title, { fontSize: 12, bold: true }, 6);
    line(`Status: ${STATUS_LABEL[tally.status] || tally.status}`, {}, 3);
    line(`Periode: ${formatDate(tally.startDate)} s.d. ${formatDate(tally.endDate)}`, {}, 3);
    line(`Dicetak pada: ${formatDate(tally.generatedAt)}`, {}, 16);

    // ===== Tabel Hasil Perolehan Suara =====
    line('Hasil Perolehan Suara', { fontSize: 12, bold: true }, 8);

    const col = {
      no: { x: left, width: 30 },
      nama: { x: left + 34, width: 260 },
      suara: { x: left + 34 + 264, width: 70 },
      persen: { x: left + 34 + 264 + 74, width: 70 }
    };

    const headerHeight = Math.max(
      doc.heightOfString('No', { width: col.no.width }),
      doc.heightOfString('Nama Kandidat', { width: col.nama.width })
    );
    ensureSpace(headerHeight + 10);
    doc.font('Helvetica-Bold').fontSize(9).fillColor('#1a1a1a');
    doc.text('No', col.no.x, y, { width: col.no.width });
    doc.text('Nama Kandidat', col.nama.x, y, { width: col.nama.width });
    doc.text('Suara', col.suara.x, y, { width: col.suara.width, align: 'right' });
    doc.text('Persentase', col.persen.x, y, { width: col.persen.width, align: 'right' });
    y += headerHeight + 5;

    ensureSpace(2);
    doc.moveTo(left, y).lineTo(right, y).strokeColor('#999999').lineWidth(0.5).stroke();
    y += 8;

    for (const candidate of tally.candidates) {
      const name = candidate.viceName ? `${candidate.name} & ${candidate.viceName}` : candidate.name;
      const nameHeight = doc.heightOfString(name, { width: col.nama.width });
      const rowHeight = Math.max(nameHeight, 11);
      ensureSpace(rowHeight + 7);

      doc.font('Helvetica').fontSize(9).fillColor('#1a1a1a');
      doc.text(`0${candidate.candidateNumber}`, col.no.x, y, { width: col.no.width });
      doc.text(name, col.nama.x, y, { width: col.nama.width });
      doc.text(String(candidate.voteCount ?? 0), col.suara.x, y, { width: col.suara.width, align: 'right' });
      doc.text(`${candidate.votePercentage ?? 0}%`, col.persen.x, y, { width: col.persen.width, align: 'right' });

      y += rowHeight + 7;
    }

    y += 12;

    // ===== Rekapitulasi Partisipasi =====
    line('Rekapitulasi Partisipasi Pemilih', { fontSize: 12, bold: true }, 8);
    line(`Total Pemilih Terdaftar (DPT): ${tally.turnout.totalEligible}`, {}, 3);
    line(`Total yang Memberikan Suara: ${tally.turnout.totalVoted}`, {}, 3);
    line(`Partisipasi: ${tally.turnout.percentage}%`, {}, 12);

    line('Berdasarkan Kategori Pengguna:', { bold: true }, 4);
    for (const [key, stat] of Object.entries(tally.turnout.byUserType)) {
      y += drawText(`${key}: ${stat.voted}/${stat.total} (${stat.percentage}%)`, left + 12, contentWidth - 12) + 2;
    }
    y += 10;

    line('Berdasarkan Rombel/Kelompok:', { bold: true }, 4);
    for (const [key, stat] of Object.entries(tally.turnout.byGroup)) {
      y += drawText(`${key}: ${stat.voted}/${stat.total} (${stat.percentage}%)`, left + 12, contentWidth - 12) + 2;
    }

    y += 30;

    // ===== Tanda Tangan =====
    ensureSpace(70);
    const sigWidth = contentWidth / 3;
    const signers = ['Ketua Panitia', 'Sekretaris', 'Saksi'];
    signers.forEach((label, i) => {
      const x = left + i * sigWidth;
      doc.font('Helvetica').fontSize(9).fillColor('#1a1a1a').text(label, x, y, { width: sigWidth, align: 'center' });
      doc.text('(_________________________)', x, y + 50, { width: sigWidth, align: 'center' });
    });

    doc.end();
  });
}
