import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Download, CheckCircle2 } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { CERTIFICATE_DATA } from '../data/content';

export default function BirthdayCertificate() {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadPdf = () => {
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4',
    });

    const w = doc.internal.pageSize.getWidth();
    const h = doc.internal.pageSize.getHeight();

    doc.setFillColor(255, 248, 242);
    doc.rect(0, 0, w, h, 'F');

    doc.setDrawColor(36, 19, 47);
    doc.setLineWidth(1.8);
    doc.rect(10, 10, w - 20, h - 20);

    doc.setDrawColor(216, 183, 122);
    doc.setLineWidth(0.9);
    doc.rect(14, 14, w - 28, h - 28);

    doc.setDrawColor(199, 127, 155);
    doc.setLineWidth(0.35);
    doc.rect(17, 17, w - 34, h - 34);

    [
      [14, 14],
      [w - 14, 14],
      [14, h - 14],
      [w - 14, h - 14],
    ].forEach(([cx, cy]) => {
      doc.setFillColor(216, 183, 122);
      doc.circle(cx, cy, 2.2, 'F');
    });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(199, 127, 155);
    doc.text(CERTIFICATE_DATA.serial, w / 2, 30, { align: 'center' });

    doc.setFont('times', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(36, 19, 47);
    doc.text(CERTIFICATE_DATA.title, w / 2, 46, { align: 'center' });

    doc.setDrawColor(216, 183, 122);
    doc.setLineWidth(0.8);
    doc.line(w / 2 - 55, 53, w / 2 + 55, 53);

    doc.setFont('times', 'italic');
    doc.setFontSize(13);
    doc.setTextColor(81, 30, 56);
    doc.text('This certificate is proudly presented to', w / 2, 68, { align: 'center' });

    doc.setFont('times', 'bold');
    doc.setFontSize(34);
    doc.setTextColor(81, 30, 56);
    doc.text(CERTIFICATE_DATA.presentedTo, w / 2, 86, { align: 'center' });

    doc.setDrawColor(216, 183, 122);
    doc.setLineWidth(0.6);
    doc.line(w / 2 - 65, 92, w / 2 + 65, 92);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(168, 138, 174);
    doc.text('AWARDED FOR', w / 2, 106, { align: 'center' });

    doc.setFont('times', 'italic');
    doc.setFontSize(16);
    doc.setTextColor(36, 19, 47);
    const wrapped = doc.splitTextToSize(`"${CERTIFICATE_DATA.awardedFor}"`, 200);
    doc.text(wrapped, w / 2, 118, { align: 'center' });

    doc.setFillColor(81, 30, 56);
    doc.circle(w / 2, 162, 14, 'F');
    doc.setDrawColor(216, 183, 122);
    doc.setLineWidth(1);
    doc.circle(w / 2, 162, 11.5, 'S');
    doc.setFont('times', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(216, 183, 122);
    doc.text('VERIFIED', w / 2, 160.5, { align: 'center' });
    doc.text('FOREVER', w / 2, 165.5, { align: 'center' });

    doc.setDrawColor(81, 30, 56);
    doc.setLineWidth(0.5);
    doc.line(42, 168, 108, 168);
    doc.setFont('times', 'italic');
    doc.setFontSize(20);
    doc.setTextColor(81, 30, 56);
    doc.text(CERTIFICATE_DATA.issuedBy, 75, 163, { align: 'center' });
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(120, 90, 125);
    doc.text('ISSUED BY', 75, 175, { align: 'center' });

    doc.setDrawColor(81, 30, 56);
    doc.line(w - 108, 168, w - 42, 168);
    doc.setFont('times', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(36, 19, 47);
    doc.text(CERTIFICATE_DATA.date, w - 75, 163, { align: 'center' });
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(120, 90, 125);
    doc.text('CELEBRATION DATE', w - 75, 175, { align: 'center' });

    doc.setFont('times', 'italic');
    doc.setFontSize(10);
    doc.setTextColor(120, 90, 125);
    doc.text(
      'From 8 October 2024 to every version of our future — certified permanent & irreplaceable.',
      w / 2,
      189,
      { align: 'center' }
    );

    doc.save('Khadeeja-Dejuu-Official-Certificate.pdf');
    setDownloaded(true);
  };

  return (
    <section
      id="certificate"
      className="relative overflow-hidden bg-gradient-to-b from-[#24132F] via-[#3A2237] to-[#24132F] px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="grain-overlay pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D8B77A]/12 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-10 text-center sm:mb-12"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D8B77A]/50 bg-[#D8B77A]/10 px-4 py-1 text-[11px] font-medium tracking-[0.26em] text-[#D8B77A] uppercase">
            <Award className="h-3.5 w-3.5" /> 08 • Your Birthday Certificate
          </span>
          <h2 className="mb-3 font-display text-3xl sm:text-5xl font-bold text-[#FFF8F2]">
            Officially Certified For Life
          </h2>
          <p className="mx-auto max-w-xl font-editorial text-xl italic text-[#F3D8E3]/85">
            Download your keepsake PDF certificate whenever you want to remind yourself who runs
            this friendship.
          </p>
        </motion.div>

        {/* Luxury Champagne-Gold Certificate Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          className="paper-texture relative mx-auto max-w-4xl rounded-2xl border-2 border-[#D8B77A] p-3.5 sm:p-8 text-[#24132F] shadow-[0_30px_90px_rgba(0,0,0,0.6)]"
        >
          <div className="relative rounded-xl border border-[#24132F]/25 p-4 sm:p-10">
            <div className="pointer-events-none absolute inset-1.5 sm:inset-2 rounded-lg border border-[#D8B77A]/60" />

            <div className="relative z-10 text-center">
              <p className="mb-2 text-[10px] sm:text-xs font-bold tracking-[0.25em] text-[#C77F9B]">
                {CERTIFICATE_DATA.serial}
              </p>

              <h3 className="mx-auto max-w-2xl font-display text-lg sm:text-3xl font-bold tracking-wide text-[#24132F]">
                {CERTIFICATE_DATA.title}
              </h3>

              <div className="mx-auto my-3.5 h-[1px] w-32 bg-gradient-to-r from-transparent via-[#D8B77A] to-transparent sm:my-4 sm:w-36" />

              <p className="font-editorial text-base sm:text-lg italic text-[#511E38]/85">
                This certificate is proudly presented to
              </p>

              <p className="my-2.5 font-display text-2xl sm:text-5xl font-bold tracking-wider text-[#511E38] sm:my-3">
                {CERTIFICATE_DATA.presentedTo}
              </p>

              <div className="mx-auto mb-4 h-[1px] w-40 bg-[#D8B77A]/70 sm:mb-5 sm:w-48" />

              <p className="mb-1.5 text-[10px] font-bold tracking-[0.25em] text-[#A88AAE] uppercase">
                Awarded For
              </p>

              <p className="mx-auto max-w-2xl font-editorial text-base sm:text-2xl italic leading-relaxed text-[#24132F]">
                “{CERTIFICATE_DATA.awardedFor}”
              </p>

              {/* Signature & Official Seal Row */}
              <div className="mt-8 grid items-end gap-5 sm:mt-10 sm:grid-cols-3 sm:gap-6">
                <div className="border-t border-[#511E38]/35 pt-2">
                  <p className="font-handwritten text-3xl font-bold text-[#511E38]">
                    {CERTIFICATE_DATA.issuedBy}
                  </p>
                  <p className="text-[10px] font-bold tracking-[0.22em] text-[#A88AAE] uppercase">
                    Issued By
                  </p>
                </div>

                <div className="flex justify-center">
                  <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-[#D8B77A] bg-gradient-to-br from-[#511E38] to-[#24132F] text-[#D8B77A] shadow-lg">
                    <span className="text-[9px] font-bold tracking-[0.2em]">OFFICIAL</span>
                    <span className="font-display text-xs font-bold">22ND</span>
                    <span className="text-[8px] tracking-widest">EDITION</span>
                  </div>
                </div>

                <div className="border-t border-[#511E38]/35 pt-2">
                  <p className="font-display text-base font-bold text-[#24132F]">
                    {CERTIFICATE_DATA.date}
                  </p>
                  <p className="text-[10px] font-bold tracking-[0.22em] text-[#A88AAE] uppercase">
                    Date
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-8 flex flex-col items-center gap-3">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleDownloadPdf}
            className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-gradient-to-r from-[#D8B77A] via-[#F3D8E3] to-[#D8B77A] px-7 py-3.5 text-xs sm:text-sm font-bold tracking-[0.16em] text-[#24132F] shadow-[0_12px_35px_rgba(216,183,122,0.32)] transition hover:brightness-105"
          >
            <Download className="h-4 w-4" />
            <span>DOWNLOAD PDF CERTIFICATE</span>
          </motion.button>

          {downloaded && (
            <p className="inline-flex items-center gap-1.5 text-xs text-[#D8B77A]">
              <CheckCircle2 className="h-4 w-4" /> Your certificate PDF has been saved!
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
