import {
  DDA_CONFIG,
  SVC_MAP,
  estSvcLines,
  getMe,
  istParts,
  money,
} from '@/components/SmartTools/smartToolsData';

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

async function loadLogoDataUrl() {
  if (typeof window === 'undefined') return null;
  try {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = '/assets/logo.png';
    });
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth || img.width;
    canvas.height = img.naturalHeight || img.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0);
    return canvas.toDataURL('image/png');
  } catch {
    return null;
  }
}

export function proposalFileName(st) {
  return `Dr-Design-Proposal-${st?.ref || 'services'}.pdf`;
}

export async function downloadProposalPdf(st, contactOverride) {
  const { jsPDF } = await import('jspdf');
  const logoDataUrl = await loadLogoDataUrl();
  const who = contactOverride || getMe();
  const p = istParts();
  const valid = istParts(Date.now() + 15 * 86400000);
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const W = 210;
  const M = 14;
  let y = 0;

  const INK = [14, 27, 46];
  const SUN = [245, 184, 46];
  const BLUE = [11, 77, 181];
  const MUTE = [90, 106, 128];
  const SOFT = [242, 246, 250];
  const OK = [30, 154, 85];

  const fill = (c) => doc.setFillColor(c[0], c[1], c[2]);
  const color = (c) => doc.setTextColor(c[0], c[1], c[2]);
  const font = (sz, s2) => {
    doc.setFont('helvetica', s2 || 'normal');
    doc.setFontSize(sz);
  };
  const pt = (t) => String(t || '').replace(/≈\s*/g, '~').replace(/→/g, '->').replace(/⚡\s*/g, '').replace(/×/g, 'x');
  const dateStr = (q) => `${q.d} ${MON[q.m]} ${q.y}`;
  const site = DDA_CONFIG.site.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const need = (h) => {
    if (y + h > 278) {
      doc.addPage();
      y = 18;
      return true;
    }
    return false;
  };

  /* Letterhead matching Dr. Design reference */
  fill(INK);
  doc.rect(0, 0, W, 36, 'F');
  fill([255, 255, 255]);
  doc.roundedRect(M, 5, 26, 26, 3, 3, 'F');
  if (logoDataUrl) {
    try {
      doc.addImage(logoDataUrl, 'PNG', M + 1.6, 6.2, 22.8, 23.6);
    } catch {}
  }

  font(17, 'bold');
  color([255, 255, 255]);
  doc.text(DDA_CONFIG.company, M + 32, 15);
  font(8.5);
  doc.setTextColor(200, 212, 228);
  doc.text('IT Services  ·  Digital Transformation  ·  Geospatial Solutions', M + 32, 21);
  doc.text('Dehradun  ·  Delhi  ·  6+ years  ·  300+ projects', M + 32, 26);
  font(20, 'bold');
  color(SUN);
  doc.text('PROPOSAL', W - M, 16, { align: 'right' });
  font(8.5);
  doc.setTextColor(200, 212, 228);
  doc.text(`No. ${st.ref || '—'}`, W - M, 22, { align: 'right' });
  doc.text(`Date ${dateStr(p)}`, W - M, 27, { align: 'right' });
  fill(SUN);
  doc.rect(0, 36, W, 7, 'F');
  font(8, 'bold');
  color(INK);
  doc.text(`GST: ${DDA_CONFIG.gst}     |     CIN: ${DDA_CONFIG.cin}     |     ${site}`, W / 2, 40.6, { align: 'center' });

  /* Parties */
  y = 52;
  const bw = (W - 2 * M - 6) / 2;
  fill(SOFT);
  doc.roundedRect(M, y, bw, 34, 2, 2, 'F');
  doc.roundedRect(M + bw + 6, y, bw, 34, 2, 2, 'F');
  font(7.5, 'bold');
  color(BLUE);
  doc.text('PROPOSAL FOR', M + 5, y + 6);
  doc.text('PROPOSAL DETAILS', M + bw + 11, y + 6);
  font(11, 'bold');
  color(INK);
  doc.text(doc.splitTextToSize(who.name || '—', bw - 10)[0], M + 5, y + 13);
  font(9);
  color([60, 72, 90]);
  [who.company && who.company !== '—' ? who.company : '', who.phone || '', who.email || '']
    .filter(Boolean)
    .forEach((t, i) => {
      doc.text(doc.splitTextToSize(t, bw - 10)[0], M + 5, y + 19 + i * 5);
    });
  [
    ['Proposal no.', st.ref || '—'],
    ['Date', dateStr(p)],
    ['Valid until', dateStr(valid)],
    ['Services', String(st.svcs.length)],
    ['Prepared by', 'Dr. Design project team'],
  ].forEach((kv, i) => {
    font(8.5, 'bold');
    color(MUTE);
    doc.text(kv[0], M + bw + 11, y + 12 + i * 4.8);
    font(8.5);
    color(INK);
    doc.text(kv[1], M + bw + 38, y + 12 + i * 4.8);
  });

  /* Overview */
  y += 42;
  font(12, 'bold');
  color(INK);
  doc.text('Your selected services', M, y);
  y += 5.5;
  font(9);
  color([60, 72, 90]);
  doc.splitTextToSize(
    st.svcs.map((id, i) => `${i + 1}. ${SVC_MAP[id].label}`).join('     '),
    W - 2 * M
  ).forEach((l) => {
    doc.text(l, M, y);
    y += 4.6;
  });

  /* One section per service (NO prices) */
  st.svcs.forEach((id, si) => {
    const s = SVC_MAP[id];
    const L = estSvcLines(id, st);
    const rows = [['Scope', L.scope, 'Selected']];
    if (L.tech) rows.push(['Platform / technology', L.tech, 'Selected']);
    if (L.design) rows.push([s.monthly ? 'Plan length' : 'Design level', L.design, 'Selected']);
    if (L.delivery) rows.push(['Delivery', L.delivery, 'Selected']);
    L.opts.forEach((f) => rows.push([f[1], f[4] || '', 'Selected']));
    L.free.forEach((f) => rows.push([f[1], f[4] || '', 'FREE']));
    if (s.hl) rows.push(['Key highlights', s.hl.join(' · '), 'Included']);
    rows.push(['Always included', s.incl.join(', '), 'Included']);

    const about = doc.splitTextToSize(pt(s.about || s.sub), W - 2 * M - 8);
    y += 6;
    need(20 + about.length * 4.2);
    fill(INK);
    doc.roundedRect(M, y, W - 2 * M, 9, 1.5, 1.5, 'F');
    font(10.5, 'bold');
    color([255, 255, 255]);
    doc.text(`${si + 1}.  ${pt(s.label)}`, M + 4, y + 6.2);
    font(8);
    color(SUN);
    doc.text(pt(s.sub), W - M - 4, y + 6.2, { align: 'right' });
    y += 13;
    font(8.8);
    color([60, 72, 90]);
    about.forEach((l) => {
      doc.text(l, M + 2, y);
      y += 4.2;
    });
    y += 1.5;

    rows.forEach((rw, i) => {
      const c1 = doc.splitTextToSize(pt(rw[0]), 58);
      const c2 = doc.splitTextToSize(pt(rw[1]), 92);
      const h = Math.max(c1.length * 4.3, c2.length * 3.9) + 4;
      need(h);
      if (i % 2 === 0) {
        fill(SOFT);
        doc.rect(M, y, W - 2 * M, h, 'F');
      }
      font(9, 'bold');
      color(INK);
      c1.forEach((l, k) => doc.text(l, M + 3, y + 4.8 + k * 4.3));
      font(8.3);
      color(MUTE);
      c2.forEach((l, k) => doc.text(l, M + 64, y + 4.8 + k * 3.9));
      const tag = rw[2];
      font(7.5, 'bold');
      const tw = doc.getTextWidth(tag) + 5;
      fill(tag === 'FREE' ? OK : tag === 'Included' ? [207, 222, 240] : [234, 242, 255]);
      doc.roundedRect(W - M - 3 - tw, y + 1.6, tw, 4.8, 2.4, 2.4, 'F');
      if (tag === 'FREE') doc.setTextColor(255, 255, 255);
      else color(BLUE);
      doc.text(tag, W - M - 3 - tw / 2, y + 5, { align: 'center' });
      y += h;
    });
  });

  if (st.note) {
    const nl = doc.splitTextToSize(pt(st.note), W - 2 * M - 8);
    y += 6;
    need(10 + nl.length * 4.2);
    font(11, 'bold');
    color(INK);
    doc.text('Your notes', M, y);
    y += 5;
    font(8.8);
    color([60, 72, 90]);
    nl.forEach((l) => {
      doc.text(l, M + 2, y);
      y += 4.2;
    });
  }

  y += 7;
  need(36);
  font(12, 'bold');
  color(INK);
  doc.text('Terms & conditions', M, y);
  y += 6;
  font(8.5);
  color([60, 72, 90]);
  [
    'This proposal summarises the services and options you selected. A formal quotation with pricing and timeline follows a short discovery call.',
    'Domain, hosting, paid plugins/themes, SMS/WhatsApp API, ad spend and other third-party fees are not included unless agreed in the quotation.',
    'Scope changes or additions after approval are quoted separately. Work starts after receipt of content, access and approval.',
    'Support is available Monday to Saturday, 10 AM–6 PM IST. Source files and ownership transfer on full payment.',
    'This proposal is valid for 15 days from the date above.',
  ].forEach((t, i) => {
    const ls = doc.splitTextToSize(`${i + 1}.  ${t}`, W - 2 * M);
    need(ls.length * 4.2 + 1);
    ls.forEach((l) => {
      doc.text(l, M, y);
      y += 4.2;
    });
    y += 0.8;
  });

  y += 14;
  need(26);
  doc.setDrawColor(INK[0], INK[1], INK[2]);
  doc.line(M, y, M + 62, y);
  doc.line(W - M - 62, y, W - M, y);
  font(8.5, 'bold');
  color(INK);
  doc.text('Accepted by (client)', M, y + 5);
  doc.text(`For ${DDA_CONFIG.company}`, W - M, y + 5, { align: 'right' });
  font(8);
  color(MUTE);
  doc.text('Name, signature & date', M, y + 9.5);
  doc.text('Authorised signatory', W - M, y + 9.5, { align: 'right' });

  const n = doc.internal.getNumberOfPages();
  for (let i = 1; i <= n; i += 1) {
    doc.setPage(i);
    fill(SUN);
    doc.rect(0, 284, W, 1.2, 'F');
    font(7.5);
    color(MUTE);
    doc.text(`${DDA_CONFIG.company}  ·  ${DDA_CONFIG.address}`, M, 289);
    doc.text(`${DDA_CONFIG.phone} (Call / WhatsApp)  ·  ${DDA_CONFIG.email}  ·  ${site}  ·  Mon–Sat, 10 AM–6 PM IST`, M, 293);
    doc.text(`Page ${i} of ${n}`, W - M, 293, { align: 'right' });
  }
  doc.setProperties({ title: `Proposal ${st.ref || ''} — ${DDA_CONFIG.company}`, author: DDA_CONFIG.company });
  doc.save(proposalFileName(st));
}

export async function downloadGrowthPlanPdf(R, r, cur, ref, niche, cat, contactOverride) {
  const { jsPDF } = await import('jspdf');
  const logoDataUrl = await loadLogoDataUrl();
  const who = contactOverride || getMe();
  const p = istParts();
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const W = 210;
  const M = 14;
  let y = 0;

  const INK = [14, 27, 46];
  const SUN = [245, 184, 46];
  const BLUE = [11, 77, 181];
  const MUTE = [90, 106, 128];
  const LINE = [222, 230, 238];
  const SOFT = [242, 246, 250];
  const OK = [30, 154, 85];

  const fill = (c) => doc.setFillColor(c[0], c[1], c[2]);
  const color = (c) => doc.setTextColor(c[0], c[1], c[2]);
  const font = (sz, st2) => {
    doc.setFont('helvetica', st2 || 'normal');
    doc.setFontSize(sz);
  };
  const site = DDA_CONFIG.site.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const need = (h) => {
    if (y + h > 278) {
      doc.addPage();
      y = 18;
      return true;
    }
    return false;
  };
  const pdfMoney = (v) => {
    if (cur === 'inr') return `Rs. ${Math.round(v).toLocaleString('en-IN')}`;
    return `USD ${Math.round(v).toLocaleString('en-US')}`;
  };
  const mny = (v) => {
    const st = cur === 'inr' ? (v < 20000 ? 100 : 500) : (v < 500 ? 5 : 10);
    return pdfMoney(Math.round(v / st) * st);
  };
  const pt = (t) => String(t || '').replace(/≈\s*/g, '~').replace(/→/g, '->').replace(/×/g, 'x');
  const x10 = (v) => `${Math.round(v * 10) / 10}x`;

  fill(INK);
  doc.rect(0, 0, W, 36, 'F');
  fill([255, 255, 255]);
  doc.roundedRect(M, 5, 26, 26, 3, 3, 'F');
  if (logoDataUrl) {
    try {
      doc.addImage(logoDataUrl, 'PNG', M + 1.6, 6.2, 22.8, 23.6);
    } catch {}
  }
  font(17, 'bold');
  color([255, 255, 255]);
  doc.text(DDA_CONFIG.company, M + 32, 15);
  font(8.5);
  doc.setTextColor(200, 212, 228);
  doc.text('IT Services  ·  Digital Transformation  ·  Geospatial Solutions', M + 32, 21);
  doc.text('Dehradun  ·  Delhi  ·  6+ years  ·  300+ projects', M + 32, 26);
  font(20, 'bold');
  color(SUN);
  doc.text('GROWTH PLAN', W - M, 16, { align: 'right' });
  font(8.5);
  doc.setTextColor(200, 212, 228);
  doc.text(`No. ${ref}`, W - M, 22, { align: 'right' });
  doc.text(`Date ${p.d} ${MON[p.m]} ${p.y}`, W - M, 27, { align: 'right' });
  fill(SUN);
  doc.rect(0, 36, W, 7, 'F');
  font(8, 'bold');
  color(INK);
  doc.text(`GST: ${DDA_CONFIG.gst}     |     CIN: ${DDA_CONFIG.cin}     |     ${site}`, W / 2, 40.6, { align: 'center' });

  y = 52;
  const bw = (W - 2 * M - 6) / 2;
  fill(SOFT);
  doc.roundedRect(M, y, bw, 36, 2, 2, 'F');
  doc.roundedRect(M + bw + 6, y, bw, 36, 2, 2, 'F');
  font(7.5, 'bold');
  color(BLUE);
  doc.text('PREPARED FOR', M + 5, y + 6);
  doc.text('YOUR BUSINESS', M + bw + 11, y + 6);
  font(11, 'bold');
  color(INK);
  doc.text(doc.splitTextToSize(who.name || '—', bw - 10)[0], M + 5, y + 13);
  font(9);
  color([60, 72, 90]);
  [who.company && who.company !== '—' ? who.company : '', who.phone || '', who.email || '']
    .filter(Boolean)
    .forEach((t, i) => doc.text(doc.splitTextToSize(t, bw - 10)[0], M + 5, y + 19 + i * 5));

  [
    ['Business', niche],
    ['Category', cat],
    ['Visitors', `${R.visitors.toLocaleString('en-IN')} / month`],
    ['Enquire / buy', `${R.conv}% / ${R.close}%`],
    ['Customer value', mny(R.value)],
    ['Profit margin', `${R.margin}%`],
  ].forEach((kv, i) => {
    font(8.5, 'bold');
    color(MUTE);
    doc.text(kv[0], M + bw + 11, y + 12 + i * 4.4);
    font(8.5);
    color(INK);
    doc.text(String(kv[1]), M + bw + 40, y + 12 + i * 4.4);
  });

  y += 44;
  font(12, 'bold');
  color(INK);
  doc.text(`Your selected services (${r.sel.length})`, M, y);
  y += 4;
  fill(INK);
  doc.rect(M, y, W - 2 * M, 8, 'F');
  font(8.5, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('#', M + 3, y + 5.3);
  doc.text('Service', M + 10, y + 5.3);
  doc.text('What it does for you', M + 72, y + 5.3);
  doc.text('What is included', M + 118, y + 5.3);
  y += 8;

  r.sel.forEach((s, i) => {
    const c1 = doc.splitTextToSize(pt(s.label), 58);
    const c2 = doc.splitTextToSize(pt(s.fx), 42);
    const c3 = doc.splitTextToSize(pt(s.del), 62);
    const h = Math.max(c1.length * 4.4, c2.length * 3.9, c3.length * 3.9) + 5;
    need(h);
    if (i % 2) {
      fill(SOFT);
      doc.rect(M, y, W - 2 * M, h, 'F');
    }
    font(9);
    color(MUTE);
    doc.text(String(i + 1), M + 3, y + 5);
    font(9.5, 'bold');
    color(INK);
    c1.forEach((l, k) => doc.text(l, M + 10, y + 5 + k * 4.4));
    font(8.3);
    color([45, 58, 78]);
    c2.forEach((l, k) => doc.text(l, M + 72, y + 5 + k * 3.9));
    font(8);
    color(MUTE);
    c3.forEach((l, k) => doc.text(l, M + 118, y + 5 + k * 3.9));
    y += h;
    doc.setDrawColor(LINE[0], LINE[1], LINE[2]);
    doc.line(M, y, W - M, y);
  });

  if (r.hasAds) {
    y += 5;
    need(6);
    font(8.5);
    color([60, 72, 90]);
    doc.text(`Planned ad budget: ${mny(r.adBudget)} per month (paid directly to Google/Meta), assumed return ${R.roas}x (ROAS).`, M, y);
  }

  y += 9;
  need(60);
  font(12, 'bold');
  color(INK);
  doc.text('Your 12-month estimate', M, y);
  y += 5;
  const cards = [
    ['Enquiries / month', `${Math.round(r.leads0)} -> ${Math.round(r.leads1)}`],
    ['New customers / month', `${r.cust0 < 10 ? Math.round(r.cust0 * 10) / 10 : Math.round(r.cust0)} -> ${r.cust1 < 10 ? Math.round(r.cust1 * 10) / 10 : Math.round(r.cust1)}`],
    ['Extra revenue / month', mny(r.monthRev)],
    ['Extra profit / month', mny(r.monthProfit)],
  ];
  const cw = (W - 2 * M - 9) / 4;
  cards.forEach((c, i) => {
    const x = M + i * (cw + 3);
    fill(i === 3 ? [232, 247, 238] : i === 0 ? [234, 242, 255] : SOFT);
    doc.roundedRect(x, y, cw, 18, 2, 2, 'F');
    font(7.5, 'bold');
    color(MUTE);
    doc.text(c[0], x + 4, y + 6);
    font(12.5, 'bold');
    color(i === 3 ? OK : i === 0 ? BLUE : INK);
    doc.text(c[1], x + 4, y + 14);
  });
  y += 23;

  const ch = 34;
  const cx0 = M + 18;
  const cwid = W - 2 * M - 18;
  const mx = Math.max(...r.months.map((x) => x.rev), 1);
  font(7);
  color(MUTE);
  doc.text(mny(mx), M, y + 3);
  doc.text('0', M + 12, y + ch);
  doc.setDrawColor(LINE[0], LINE[1], LINE[2]);
  doc.line(cx0, y + ch, cx0 + cwid, y + ch);
  const bwid = cwid / 12 - 3;
  r.months.forEach((m, i) => {
    const bx = cx0 + i * (cwid / 12) + 1.5;
    const hr = (m.rev / mx) * (ch - 4);
    const hp = (m.profit / mx) * (ch - 4);
    fill([207, 222, 240]);
    doc.rect(bx, y + ch - hr, bwid, hr, 'F');
    fill(SUN);
    doc.rect(bx, y + ch - hp, bwid, hp, 'F');
    font(7);
    color(MUTE);
    doc.text(`M${m.m}`, bx + bwid / 2, y + ch + 4, { align: 'center' });
  });
  y += ch + 9;
  fill([207, 222, 240]);
  doc.rect(M, y - 2.5, 3, 3, 'F');
  font(8);
  color(MUTE);
  doc.text('Extra revenue', M + 5, y);
  fill(SUN);
  doc.rect(M + 30, y - 2.5, 3, 3, 'F');
  doc.text('Extra profit', M + 35, y);
  font(8.5);
  color(INK);
  doc.text(
    `12 months: +${Math.round(r.leadsYear)} enquiries  ·  revenue ${mny(r.totRev)}  ·  profit ${mny(r.totProfit)}  ·  return ${x10(r.ros)}  ·  ${r.payback ? `pays back in month ${r.payback}` : 'pays back after month 12'}`,
    W - M,
    y,
    { align: 'right' }
  );

  y += 9;
  need(30);
  font(12, 'bold');
  color(INK);
  doc.text('How this estimate works', M, y);
  y += 5.5;
  font(8.3);
  color([60, 72, 90]);
  [
    'Starts from your business numbers (industry averages unless you changed them).',
    `Each service adds a typical lift to visitors, enquiry rate or closing rate; we count only ${Math.round(DDA_CONFIG.roi.realism * 100)}% of it and build it up over ${DDA_CONFIG.roi.rampMonths} months.`,
    'Ads revenue = ad budget x ROAS. Profit = extra revenue x your margin. Return on spend compares 12-month extra revenue with the plan cost.',
    'These are estimates based on industry averages, not guarantees. Your exact quotation follows a free 30-minute call.',
  ].forEach((t, i) => {
    const ls = doc.splitTextToSize(`${i + 1}.  ${t}`, W - 2 * M);
    need(ls.length * 4 + 1);
    ls.forEach((l) => {
      doc.text(l, M, y);
      y += 4;
    });
    y += 0.8;
  });

  const pages = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pages; i += 1) {
    doc.setPage(i);
    fill(SUN);
    doc.rect(0, 284, W, 1.2, 'F');
    font(7.5);
    color(MUTE);
    doc.text(`${DDA_CONFIG.company}  ·  ${DDA_CONFIG.address}`, M, 289);
    doc.text(`${DDA_CONFIG.phone} (Call / WhatsApp)  ·  ${DDA_CONFIG.email}  ·  ${site}  ·  Mon–Sat, 10 AM–6 PM IST`, M, 293);
    doc.text(`Page ${i} of ${pages}`, W - M, 293, { align: 'right' });
  }
  doc.setProperties({ title: `Growth Plan ${ref} — ${DDA_CONFIG.company}`, author: DDA_CONFIG.company });
  const file = `Dr-Design-Growth-Plan-${ref}.pdf`;
  doc.save(file);
  return file;
}
