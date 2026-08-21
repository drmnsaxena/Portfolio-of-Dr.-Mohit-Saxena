import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";

export const runtime = "nodejs";

const navy = rgb(27 / 255, 77 / 255, 154 / 255);
const ink = rgb(23 / 255, 25 / 255, 28 / 255);
const muted = rgb(89 / 255, 97 / 255, 108 / 255);

function wrap(text: string, font: PDFFont, size: number, width: number) {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) > width && current) { lines.push(current); current = word; } else current = next;
  }
  if (current) lines.push(current);
  return lines;
}

function paragraph(page: PDFPage, text: string, font: PDFFont, size: number, x: number, y: number, width: number, color = ink, lineHeight = size * 1.35) {
  const lines = wrap(text, font, size, width);
  lines.forEach((line, index) => page.drawText(line, { x, y: y - index * lineHeight, size, font, color }));
  return y - lines.length * lineHeight;
}

export async function GET() {
  const pdf = await PDFDocument.create();
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const width = 595.28, height = 841.89, margin = 46, contentWidth = width - margin * 2;
  let page = pdf.addPage([width, height]);
  let y = height - margin;
  const newPage = () => { page = pdf.addPage([width, height]); y = height - margin; };
  const ensure = (space: number) => { if (y < margin + space) newPage(); };
  const section = (title: string) => { ensure(45); y -= 15; page.drawText(title.toUpperCase(), { x: margin, y, size: 9, font: bold, color: navy }); y -= 18; };
  const role = (organization: string, title: string, period: string, body: string) => {
    ensure(105);
    page.drawText(organization, { x: margin, y, size: 10.5, font: bold, color: ink }); y -= 14;
    page.drawText(`${title}  |  ${period}`, { x: margin, y, size: 8.7, font: regular, color: muted }); y -= 15;
    y = paragraph(page, body, regular, 8.8, margin, y, contentWidth, ink, 12.2) - 8;
  };

  page.drawText("Dr. Mohit Saxena, MBBS, MBA", { x: margin, y, size: 23, font: bold, color: ink }); y -= 28;
  page.drawText("Director, Analytics & P&L", { x: margin, y, size: 12, font: regular, color: navy }); y -= 20;
  page.drawText("Delhi NCR, India  |  drmnsaxena@gmail.com  |  linkedin.com/in/drmnsaxena", { x: margin, y, size: 8.6, font: regular, color: muted }); y -= 26;
  y = paragraph(page, "Physician, analytics leader, and strategy professional with 23+ years across healthcare consulting, research, analytics, responsible AI adoption, and enterprise team leadership. Experienced across consumer health, pharmaceuticals, and medical devices in global markets.", regular, 9.4, margin, y, contentWidth, ink, 13.2);

  section("Leadership profile");
  for (const item of ["Leads multidisciplinary research and process-excellence capability at enterprise scale.", "Combines clinical perspective, analytics, primary research, and strategy to solve unstructured healthcare questions.", "Builds future-ready teams through coaching, reusable knowledge, governance, and responsible AI adoption.", "Experienced across market assessment, competitive intelligence, forecasting, evidence generation, and operating-model transformation."]) {
    page.drawText("•", { x: margin, y, size: 9, font: bold, color: navy });
    y = paragraph(page, item, regular, 8.9, margin + 13, y, contentWidth - 13, ink, 12.2) - 3;
  }

  section("Experience");
  role("WNS, part of Capgemini", "Director Analytics", "February 2025 — Present", "Leads analytics, R&D research operations, process excellence, and future-ready capability for a global consumer-health organization. Focus areas include stakeholder partnership, talent, governance, scalable operating models, and AI-augmented workflows with human validation.");
  role("IQVIA", "Engagement Manager", "March 2021 — November 2024", "Led pharmaceutical and medical-device consulting engagements across India, the Middle East, Africa, Europe, and the United States. Supported client problem solving, business development, primary research, knowledge assets, recruitment, mentoring, and delivery leadership.");
  role("Frost & Sullivan", "Principal Consultant, Healthcare & Life Sciences", "July 2018 — January 2021", "Advised healthcare and life-sciences organizations through market intelligence, growth strategy, opportunity assessment, and domain-led research. Contributed to public-sector knowledge partnerships.");
  role("ZS Associates", "Consultant to Manager, Business Research", "July 2010 — June 2018", "Built and led capabilities spanning epidemiology, forecasting, competitive intelligence, and knowledge management. Held responsibility for research teams, offering development, and portfolio delivery.");
  role("Clinical practice in India and the United Kingdom", "Physician", "Early career", "Developed the clinical grounding, patient-centered perspective, and evidence discipline that continue to shape strategic problem solving.");

  section("Education");
  y = paragraph(page, "Senior Management Programme in Business Analytics — Indian Institute of Management Calcutta, 2021", regular, 9, margin, y, contentWidth) - 4;
  y = paragraph(page, "PGDM / MBA (Executive) — Institute of Management Technology, Ghaziabad, 2009", regular, 9, margin, y, contentWidth) - 4;
  y = paragraph(page, "MBBS — Kasturba Medical College, Manipal, MAHE, 2001", regular, 9, margin, y, contentWidth);
  section("Selected knowledge work");
  paragraph(page, "White papers and research spanning Ayurvedic services, pharmaceutical exports, healthcare service quality, and clinical inquiry, including knowledge partnerships with FICCI and PHARMEXCIL.", regular, 9, margin, y, contentWidth);
  page.drawText("Public portfolio resume. Confidential client details and financial information intentionally omitted.", { x: margin, y: 26, size: 7.2, font: regular, color: muted });

  const bytes = await pdf.save();
  const body = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(body).set(bytes);
  return new Response(body, { headers: { "Content-Type": "application/pdf", "Content-Disposition": 'attachment; filename="dr-mohit-saxena-resume.pdf"', "Cache-Control": "public, max-age=3600" } });
}
