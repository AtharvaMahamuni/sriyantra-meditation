import { mkdir, writeFile, rm } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import path from "node:path";

const outDir = path.resolve("public/guides");
const tmpDir = path.resolve(".tmp-guides");
const pdfPath = path.join(outDir, "mantra-meditation-choosing-and-using-a-mantra.pdf");
const htmlPath = path.join(tmpDir, "mantra-guide.html");

await mkdir(outDir, { recursive: true });
await mkdir(tmpDir, { recursive: true });

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Mantra Meditation: Choosing and Using a Mantra — Reference Guide</title>
<style>
  @page { size: A4; margin: 18mm 18mm 18mm 18mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", sans-serif;
    color: #26251e;
    background: #ffffff;
    font-size: 10.5pt;
    line-height: 1.55;
  }
  .eyebrow {
    font-family: "JetBrains Mono", monospace;
    font-size: 8pt;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #f54e00;
    margin-bottom: 6px;
  }
  h1 {
    font-size: 21pt;
    font-weight: 500;
    letter-spacing: -0.02em;
    margin-bottom: 8px;
    color: #26251e;
  }
  .subtitle {
    color: #5a5852;
    font-size: 10.5pt;
    margin-bottom: 18px;
    padding-bottom: 14px;
    border-bottom: 1px solid #e6e5e0;
  }
  h2 {
    font-size: 13pt;
    font-weight: 600;
    margin: 18px 0 8px;
    color: #26251e;
  }
  p { margin-bottom: 10px; color: #3d3b34; }
  table {
    width: 100%;
    border-collapse: collapse;
    margin: 12px 0 16px;
    font-size: 9.5pt;
  }
  th, td {
    border: 1px solid #e6e5e0;
    padding: 7px 9px;
    text-align: left;
    vertical-align: top;
  }
  th {
    background: #f7f7f4;
    font-weight: 600;
    color: #26251e;
  }
  .script-box {
    background: #fafaf7;
    border: 1px solid #e6e5e0;
    border-left: 3px solid #f54e00;
    border-radius: 6px;
    padding: 12px 14px;
    margin: 12px 0;
  }
  ol, ul { margin: 8px 0 14px 20px; }
  li { margin-bottom: 5px; }
  .footer {
    margin-top: 22px;
    padding-top: 10px;
    border-top: 1px solid #e6e5e0;
    font-size: 8.5pt;
    color: #807d72;
    display: flex;
    justify-content: space-between;
  }
</style>
</head>
<body>
  <div class="eyebrow">Sri Yantra Meditation • Practical Field Guide</div>
  <h1>Mantra Meditation: Choosing &amp; Using a Mantra</h1>
  <p class="subtitle">
    A concise reference covering mantra meditation meaning, how to choose a resonant sound or phrase, beginner daily steps, and a verbatim 10-minute guided meditation script.
  </p>

  <h2>1. What Is Mantra Meditation?</h2>
  <p>
    In meditation, a <strong>mantra</strong> (from Sanskrit <em>man</em> "mind" + <em>tra</em> "instrument/vehicle") is a syllable, word, or short sacred phrase repeated silently or aloud as an intentional focus anchor. Rather than fighting intrusive thoughts, mantra meditation gives the thinking mind a gentle rhythm (<em>japa</em>) so scattered attention gradually settles into stillness.
  </p>

  <h2>2. Choosing Your Mantra</h2>
  <p>Select a single mantra and commit to it for at least 21 days instead of switching mid-session:</p>
  <table>
    <thead>
      <tr>
        <th>Mantra</th>
        <th>Tradition &amp; Pronunciation</th>
        <th>Meaning &amp; Primary Focus</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Om (ॐ)</strong></td>
        <td>Vedic • <em>"A-U-M"</em> (136.1 Hz resonance)</td>
        <td>Primordial vibration; ideal for stillness, grounding, and Sri Yantra Trataka.</td>
      </tr>
      <tr>
        <td><strong>So-Hum</strong></td>
        <td>Yogic breath • <em>"So"</em> (inhale) / <em>"Hum"</em> (exhale)</td>
        <td>"I am That"; synchronizes effortlessly with natural breathing rhythm.</td>
      </tr>
      <tr>
        <td><strong>Om Namah Shivaya</strong></td>
        <td>Classical • <em>"Om Na-mah Shi-va-ya"</em></td>
        <td>"I honor the stillness within"; calming emotional balance and focus.</td>
      </tr>
      <tr>
        <td><strong>Peace / One</strong></td>
        <td>Secular • Quiet single-syllable cue</td>
        <td>Clean non-sectarian relaxation anchor for stress reduction and sleep.</td>
      </tr>
    </tbody>
  </table>

  <h2>3. Daily Practice Steps for Beginners (10 Minutes)</h2>
  <ol>
    <li><strong>Set Posture &amp; Sound:</strong> Sit upright with relaxed shoulders. Optional: play a subtle 136.1 Hz Om or singing bowl drone at low volume.</li>
    <li><strong>Establish Breath Rhythm:</strong> Take three slow, audible exhales to release jaw and shoulder tension.</li>
    <li><strong>Begin Repetition:</strong> Repeat your mantra aloud 3 times, whisper 3 times, then shift to effortless silent mental repetition.</li>
    <li><strong>Return Without Judgment:</strong> When thoughts pull you away, simply notice and resume the next syllable gently.</li>
    <li><strong>Rest in Silence:</strong> Let go of repetition for the final 60 seconds and sit quietly before opening your eyes.</li>
  </ol>

  <h2>4. Guided Mantra Meditation Script (5–10 Minutes)</h2>
  <div class="script-box">
    <p>"Settle into a steady seat and let your eyelids rest half-closed or shut. Feel the weight of your hips against the floor or chair. Take one unhurried breath in through the nose... and release it slowly.</p>
    <p>Bring your chosen mantra—such as <em>Om</em>—into awareness. Don't force it quickly or loudly. Hear it inwardly like a soft ripple on calm water: <em>Om... pause... Om...</em></p>
    <p>When plans, memories, or distractions arise, treat them like clouds passing behind the sound. Gently guide your attention back to the next repetition. Continue smoothly for five to ten minutes. When ready, release the mantra and sit for three quiet breaths before returning to your day."</p>
  </div>

  <div class="footer">
    <span>Sri Yantra Meditation • sriyantrameditation.com</span>
    <span>By Atharva Mahamuni (@athmatwt)</span>
  </div>
</body>
</html>`;

await writeFile(htmlPath, html, "utf8");

execFileSync(
  "/usr/bin/google-chrome",
  [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--print-to-pdf-no-header",
    `--print-to-pdf=${pdfPath}`,
    `file://${htmlPath}`,
  ],
  { stdio: "pipe" }
);

await rm(tmpDir, { recursive: true, force: true });
console.log(`✅ Generated printable PDF guide at ${pdfPath}`);
