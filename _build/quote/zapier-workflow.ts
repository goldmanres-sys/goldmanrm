import { defineDurable } from "@zapier/zapier-durable";
import { createZapierSdk } from "@zapier/zapier-sdk";
import { z } from "zod";
import { goldmanQuote } from "./lib/core.ts";

// Website quote form -> job list row, urgent alert to Goldman, quote to the client.
// Prices are worked out again here, so a changed web page cannot change a price.
const sdk = createZapierSdk();
const GOLDMAN = "goldmanres@gmail.com";
const SITE = "https://goldmanres-sys.github.io/goldmanrm/";
const SHEET = "1pJstU58uBDKWCXTOARN2QDNrMZ1YpP6i9_kuNn56IpY";
const JOBS = ["Transcription", "Transcription and translation", "Document translation"];
const text = z.union([z.string(), z.number(), z.boolean()]).nullable().optional();
const InputSchema = z.object({ no: text, job: text, minutes: text, turnaround: text, from: text, to: text, words: text, certified: text, start: text, name: text, company: text, address: text, email: text, phone: text, website: text }).loose();

const safe = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] ?? c);
// Names and addresses are repeated in emails, so links are not allowed in them.
const clean = (v: unknown, max: number) => String(v ?? "").replace(/[\u0000-\u001f<>]+/g, " ").replace(/https?:|www\.|:\/\//gi, "").replace(/\.(?=\S)/g, ". ").trim().slice(0, max);
const cell = (s: string) => (/^[=+\-@]/.test(s) ? "'" + s : s);

const workflow = defineDurable({
  name: "goldman-website-quotes",
  inputSchema: InputSchema,
  run: async (ctx, rawInput) => {
    const i = InputSchema.parse(rawInput);
    const s = (v: unknown, max = 60) => String(v ?? "").trim().slice(0, max);
    const email = s(i.email, 120);
    const c = { name: clean(i.name, 80), company: clean(i.company, 100), address: clean(i.address, 250), phone: s(i.phone, 30).replace(/[^\d+ ()-]/g, "") };
    if (s(i.website)) return { skipped: "robot" };
    if (!c.name || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[a-z]{2,}$/i.test(email) || !JOBS.includes(s(i.job))) return { skipped: "incomplete" };
    const now = await ctx.step("read-malaysia-time", async () => new Date(Date.now() + 8 * 3600e3).toISOString());
    const today = now.slice(0, 10);
    const no = /^GQ-\d{6}-\d{6}$/.test(s(i.no)) ? s(i.no) : "GQ-" + now.slice(2, 19).replace(/[-:]/g, "").replace("T", "-");
    const q = await ctx.step("work-out-price", async () => goldmanQuote({ job: s(i.job), minutes: s(i.minutes), turnaround: s(i.turnaround), from: clean(i.from, 40), to: clean(i.to, 40), words: s(i.words), certified: s(i.certified) === "yes", start: s(i.start) }, today));
    if (q.error) return { skipped: q.error };

    const date = (k: string) => q.dates.find((d: string[]) => d[0] === k)?.[1] ?? "";
    const due = date("Transcript ready by") || "To be confirmed";
    const work = q.rows.map((r: string[]) => `${r[0]}: ${r[1]} = ${r[2]}`).join("; ");
    const table = (rows: string[][]) => '<table style="border-collapse:collapse;width:100%;margin:0 0 18px">' + rows.map((r) => "<tr>" + r.map((x, n) => `<td style="padding:9px 6px;border-bottom:1px solid #E7E2D3;vertical-align:top${n === r.length - 1 ? ";text-align:right;font-weight:bold" : ""}">${safe(x)}</td>`).join("") + "</tr>").join("") + "</table>";
    const client = [c.name, c.company, c.address, email, c.phone].filter(Boolean).map(safe).join("<br>");
    const quote = `<div style="max-width:640px;font:15px/1.5 Arial,sans-serif;color:#17181A"><div style="background:#0F5C3A;color:#fff;padding:18px 22px"><b style="font-size:19px;color:#F6C445">Goldman Resources &amp; Management</b><br><span style="font-size:13px">SSM 202503306841 (003793119-T)</span></div><div style="padding:22px"><h1 style="font-size:23px;margin:0 0 14px">Quote ${no}</h1><p><b>Prepared for</b><br>${client}</p>${table(q.dates)}${table(q.rows)}<p style="font-size:19px;text-align:right"><b>Total: ${safe(q.total)}</b></p><p style="font-size:13px;color:#55564F">${q.notes.map(safe).join("<br>")}</p><p style="background:#FFF6E3;padding:12px 14px"><b>To accept:</b> reply to this email with your file and the words "I accept quote ${no}".</p><p style="font-size:13px;color:#55564F">WhatsApp 016-474 1930, ${GOLDMAN}<br>No. 108 (2nd Floor), Lengkok Cempaka 1, Bandar Amanjaya, 08000 Sungai Petani, Kedah<br>${SITE}<br><br>You received this because this address was entered in the quote form on our website. If that was not you, please ignore it.</p></div></div>`;
    const digits = c.phone.replace(/\D/g, "").replace(/^0/, "60");
    const chat = digits.length > 8 ? `<p><a href="https://wa.me/${digits}" style="background:#0F5C3A;color:#fff;padding:12px 18px;border-radius:8px;text-decoration:none;font-weight:bold">Reply to the client on WhatsApp</a></p>` : "";
    const alert = `<div style="font:15px/1.5 Arial,sans-serif;background:#F6C445;padding:16px 20px;max-width:600px"><b style="font-size:19px">URGENT: new job ${no}</b><br>Client: ${safe(c.name)}<br>Due: ${safe(due)}<br>Total: ${safe(q.total)}${q.open ? "<br><b>Some items need your price.</b>" : ""}</div>${chat}<p style="font:14px Arial,sans-serif">Replying to this email writes to the client. <a href="https://docs.google.com/spreadsheets/d/${SHEET}/edit">Open the job list</a></p>${quote}`;

    // One failed step must not stop the others.
    const result: Record<string, string> = { no };
    try {
      await ctx.step("add-job-to-list", async () =>
        sdk.runAction({
          appKey: "GoogleSheetsV2CLIAPI",
          actionType: "write",
          actionKey: "add_row",
          connection: "sheets",
          inputs: { spreadsheet: SHEET, worksheet: "0", COL$A: "NEW", COL$B: due, COL$C: no, COL$D: now.slice(0, 16).replace("T", " "), COL$E: cell(c.name), COL$F: c.phone ? "'" + c.phone : "", COL$G: cell(email), COL$H: cell(c.company), COL$I: cell(c.address), COL$J: work, COL$K: q.total, COL$L: date("You send the file by"), COL$M: date("Quote valid until") },
        }),
      );
      result.list = "added";
    } catch (e) { result.list = "failed: " + String(e).slice(0, 200); }
    try {
      await ctx.step("alert-goldman", async () =>
        sdk.runAction({
          appKey: "ZapierMailCLIAPI",
          actionType: "write",
          actionKey: "outbound",
          inputs: { to: GOLDMAN, subject: `URGENT: new job ${no}, ${c.name}, ${q.total}`, body: alert, from_name: "Goldman website", reply_to: email },
        }),
      );
      result.alert = "sent";
    } catch (e) { result.alert = "failed: " + String(e).slice(0, 200); }
    try {
      await ctx.step("email-quote-to-client", async () =>
        sdk.runAction({
          appKey: "ZapierMailCLIAPI",
          actionType: "write",
          actionKey: "outbound",
          inputs: { to: email, subject: `Your Goldman quote ${no}`, body: quote, from_name: "Goldman Resources & Management", reply_to: GOLDMAN },
        }),
      );
      result.client = "sent";
    } catch (e) { result.client = "failed: " + String(e).slice(0, 200); }
    return result;
  },
});

export default workflow;
