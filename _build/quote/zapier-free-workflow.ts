import { defineDurable } from "@zapier/zapier-durable";
import { createZapierSdk } from "@zapier/zapier-sdk";
import { z } from "zod";
import { goldmanQuote } from "./lib/core.ts";

// New answer in the Google Form "Goldman website quotes" -> one Gmail email.
// Two copies run on Zapier, because its free plan allows one action each: "alert" (urgent, to Goldman) and "client" (the quote).
const KIND: string = "alert";
const sdk = createZapierSdk();
const GOLDMAN = "goldmanres@gmail.com";
const FORM = "https://docs.google.com/forms/d/1iVu03a4Xn_OlqJnZLFn3FEE838dhDP6Ys66C7sszrBs/edit#responses";
const JOBS = ["Transcription", "Transcription and translation", "Document translation"];
const t = z.unknown();
// The form's question ids.
const InputSchema = z.object({ createTime: t, "75e85f45": t, "79d75453": t, "0cb76a17": t, "1ca8ff54": t, "7ce8eb35": t, "687925ba": t, "0de85327": t, "7c120783": t, "380395fb": t, "05c4ef83": t, "74345cc6": t, "749ee8f8": t, "5b9685d9": t, "18c4f4cb": t }).partial().loose();
const safe = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] ?? c);
// Names and addresses are repeated in emails, so links are not allowed in them.
const clean = (v: unknown, max: number) => String(v ?? "").replace(/[\u0000-\u001f<>]+/g, " ").replace(/https?:|www\.|:\/\//gi, "").replace(/\.(?=\S)/g, ". ").trim().slice(0, max);
const s = (v: unknown, max = 60) => String(v ?? "").trim().slice(0, max);

const workflow = defineDurable({
  name: "goldman-free-quotes",
  inputSchema: InputSchema,
  run: async (ctx, rawInput) => {
    const i = InputSchema.parse(rawInput);
    const name = clean(i["05c4ef83"], 80), email = s(i["5b9685d9"], 120), job = s(i["79d75453"]), no = s(i["75e85f45"]);
    if (!name || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[a-z]{2,}$/i.test(email) || !JOBS.includes(job) || !/^GQ-\d{6}-\d{6}$/.test(no)) return { skipped: "incomplete" };
    return await ctx.step("send-email", async () => {
      const today = new Date(Date.parse(s(i.createTime)) + 8 * 3600e3).toISOString().slice(0, 10);
      const q: any = goldmanQuote({ job, minutes: s(i["0cb76a17"]), turnaround: s(i["1ca8ff54"]), from: clean(i["7ce8eb35"], 40), to: clean(i["687925ba"], 40), words: s(i["0de85327"]), certified: s(i["7c120783"]) === "yes", start: s(i["380395fb"]) }, today);
      if (q.error) return { skipped: q.error };
      const phone = s(i["18c4f4cb"], 30).replace(/[^\d+ ()-]/g, "");
      const due = q.dates.find((d: string[]) => d[0] === "Transcript ready by")?.[1] ?? "To be confirmed";
      const table = (rows: string[][]) => '<table style="border-collapse:collapse;width:100%;margin:0 0 18px">' + rows.map((r) => "<tr>" + r.map((x, n) => `<td style="padding:9px 6px;border-bottom:1px solid #E7E2D3;vertical-align:top${n === r.length - 1 ? ";text-align:right;font-weight:bold" : ""}">${safe(x)}</td>`).join("") + "</tr>").join("") + "</table>";
      const client = [name, clean(i["74345cc6"], 100), clean(i["749ee8f8"], 250), email, phone].filter(Boolean).map(safe).join("<br>");
      const quote = `<div style="max-width:640px;font:15px/1.5 Arial,sans-serif;color:#17181A"><div style="background:#0F5C3A;color:#fff;padding:18px 22px"><b style="font-size:19px;color:#F6C445">Goldman Resources &amp; Management</b><br><span style="font-size:13px">SSM 202503306841 (003793119-T)</span></div><div style="padding:22px"><h1 style="font-size:23px;margin:0 0 14px">Quote ${no}</h1><p><b>Prepared for</b><br>${client}</p>${table(q.dates)}${table(q.rows)}<p style="font-size:19px;text-align:right"><b>Total: ${safe(q.total)}</b></p><p style="font-size:13px;color:#55564F">${q.notes.map(safe).join("<br>")}</p><p style="background:#FFF6E3;padding:12px 14px"><b>To accept:</b> reply to this email with your file and the words "I accept quote ${no}".</p><p style="font-size:13px;color:#55564F">Phone 016-474 1930, ${GOLDMAN}<br>No. 108 (2nd Floor), Lengkok Cempaka 1, Bandar Amanjaya, 08000 Sungai Petani, Kedah<br>https://goldmanres-sys.github.io/goldmanrm/<br><br>You received this because this address was entered in the quote form on our website. If that was not you, please ignore it.</p></div></div>`;
      const alert = `<div style="font:15px/1.5 Arial,sans-serif;background:#F6C445;padding:16px 20px;max-width:600px"><b style="font-size:19px">URGENT: new job ${no}</b><br>Client: ${safe(name)}<br>Due: ${safe(due)}<br>Phone: ${safe(phone || "not given")}<br>Email: ${safe(email)}<br>Total: ${safe(q.total)}${q.open ? "<br><b>Some items need your price.</b>" : ""}</div><p style="font:14px Arial,sans-serif">Replying to this email writes to the client. <a href="${FORM}">Open the list of jobs</a></p>${quote}`;
      await sdk.runAction({
        appKey: "GoogleMailV2CLIAPI", actionType: "write", actionKey: "message", connection: "gmail",
        inputs: KIND === "alert"
          ? { to: [GOLDMAN], subject: `URGENT: new job ${no}, ${name}, ${q.total}`, body: alert, body_type: "html", from_name: "Goldman website", reply_to: email, label_ids: ["INBOX", "UNREAD", "IMPORTANT", "STARRED"] }
          : { to: [email], subject: `Your Goldman quote ${no}`, body: quote, body_type: "html", from_name: "Goldman Resources & Management", reply_to: GOLDMAN },
      });
      return { sent: KIND, no };
    });
  },
});

export default workflow;
