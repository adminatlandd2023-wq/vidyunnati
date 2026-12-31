import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const root = join(process.cwd(), 'src', 'assets', 'content');
const technical = new Set(['angular', 'csharp', 'java', 'spring-java-frameworks', 'java-build-tools', 'pc-building', 'pc-components']);
const finance = new Set(['stock-market-india', 'mutual-funds-india', 'bonds-reits-debt-india', 'loans-for-life-india']);
const health = new Set(['gym-workouts', 'yoga', 'running', 'cycling', 'calisthenics', 'raising-a-child']);
const automotive = new Set(['r15-v3-maintenance', 'tvs-jupiter-maintenance', 'creta-maintenance']);
const generatedStarts = [
  'Create the smallest complete example that demonstrates this lesson.',
  'Turn this idea into a one-page decision note:',
  'Write a short practice plan with the starting position',
  'Make a vehicle-specific checklist before touching the machine:',
  'Use the lesson in one realistic conversation or scenario.'
];

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const out = [];
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await walk(path));
    else if (entry.isFile() && entry.name.endsWith('.md')) out.push(path);
  }
  return out;
}

function titleOf(content, file) {
  return content.match(/^#\s+(.+)$/m)?.[1]?.trim() || file.split(/[\\/]/).at(-1).replace(/\.md$/, '').replaceAll('-', ' ');
}

function specificBlock(course, title) {
  if (technical.has(course)) return `\n## Apply it\n\nBuild or inspect a smallest complete example of **${title}**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.\n\n## Check yourself\n\nWhat responsibility does **${title}** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.\n\n## Common pitfall\n\nCheck the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.\n`;
  if (finance.has(course)) return `\n## Apply it\n\nUse **${title}** to write a one-page decision note. State the time horizon, amount at risk, assumptions, fees or taxes to verify, and the downside that would change your decision. Include one worked number rather than relying on a headline return.\n\n## Check yourself\n\nWhich statement is a fact, which is an assumption, and which is a forecast? What would you verify in the current official source before acting?\n\n## Current-rules check\n\nThis is educational content, not personalised financial advice. Verify current Indian tax, regulatory, fee, eligibility, and product rules at the time of use; record the source and review date because they can change.\n`;
  if (health.has(course)) return `\n## Apply it\n\nUse **${title}** to write a five-minute practice plan: starting position, duration or repetitions, rest, one form cue, and one progression rule. Record how it felt so the next change is deliberate.\n\n## Check yourself\n\nWhat should you feel, what should you not feel, and what easier variation would you use? Name one reason to stop rather than push through.\n\n## Safety note\n\nThis is general education, not diagnosis or individual medical advice. Stop for sharp pain, dizziness, unusual breathlessness, loss of control, or worsening symptoms, and seek an appropriately qualified professional when needed.\n`;
  if (automotive.has(course)) return `\n## Apply it\n\nFor **${title}**, record the exact model year, variant, and VIN/manual reference before choosing a part, interval, torque value, or fluid. List the tools, safe support, inspection result, and the condition that means “stop and use an authorised workshop.”\n\n## Check yourself\n\nWhich step is an owner check, which requires a trained technician, and which source confirms the specification for this exact vehicle?\n\n## Safety note\n\nNever work under a vehicle supported only by a jack. Follow the manufacturer manual, use rated stands and protective equipment, and stop when the diagnosis or repair exceeds your tools or training.\n`;
  return `\n## Apply it\n\nUse **${title}** in one realistic scenario. Write what you observed, what you chose to do, and what changed. Keep the exercise small enough to complete in five minutes, then record one question that remains.\n\n## Check yourself\n\nWhat evidence supports the lesson, what remains uncertain, and what alternative explanation should you consider before drawing a conclusion?\n\n## Common pitfall\n\nDo not turn a useful idea into a universal rule. Context and individual differences matter; describe what you can observe and ask a respectful follow-up when the stakes are meaningful.\n`;
}

let changed = 0;
for (const file of await walk(root)) {
  const course = relative(root, file).split(/[\\/]/)[0];
  let content = await readFile(file, 'utf8');
  const hadGenerated = generatedStarts.some(start => content.includes(start));
  if (hadGenerated) {
    const marker = content.indexOf('\n## Apply it\n');
    if (marker >= 0) content = content.slice(0, marker).trimEnd();
    content += specificBlock(course, titleOf(content, file));
  }
  if (finance.has(course) && !content.includes('## Current-rules check')) {
    content = content.trimEnd() + `\n\n## Current-rules check\n\nEducational content only, not personalised financial advice. Verify the current Indian tax, regulatory, fee, and eligibility rules from an official source before acting, and record the source and review date.\n`;
  }
  if (automotive.has(course) && !content.includes('VIN/manual reference')) {
    content = content.trimEnd() + `\n\n## Vehicle applicability\n\nConfirm the exact model year, variant, and VIN/manual before applying an interval, fluid, torque value, or part recommendation. Specifications can differ across markets and revisions.\n`;
  }
  if (content.includes('https://www.rbi.org.in/scripts/FAQView.aspx/FAQView.aspx?Id=145')) {
    content = content.replace('https://www.rbi.org.in/scripts/FAQView.aspx/FAQView.aspx?Id=145', 'https://www.rbi.org.in/Scripts/FAQView.aspx?Id=145');
  }
  if (content !== await readFile(file, 'utf8')) { await writeFile(file, content.trimEnd() + '\n', 'utf8'); changed++; }
}
console.log(`Revised ${changed} lessons.`);
