import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const root = join(process.cwd(), 'src', 'assets', 'content');
const technical = new Set(['angular', 'csharp', 'java', 'spring-java-frameworks', 'java-build-tools', 'pc-building', 'pc-components']);
const finance = new Set(['stocks-india', 'mutual-funds-india', 'bonds-reits-debt-india', 'loans-for-life-india']);
const health = new Set(['gym-workouts', 'yoga', 'running', 'cycling', 'calisthenics', 'raising-a-child']);
const automotive = new Set(['r15-v3-maintenance']);

async function files(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const result = [];
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) result.push(...await files(path));
    else if (entry.isFile() && entry.name.endsWith('.md')) result.push(path);
  }
  return result;
}

function enrichment(course) {
  if (technical.has(course)) return `
## Apply it

Create the smallest complete example that demonstrates this lesson. Include the file path, required imports, one realistic input, and the expected output. Run it before moving on; a fragment that only looks plausible is not a working example.

## Check yourself

What responsibility does this technique own, what boundary should it not cross, and what observable result would prove that it works? Write the answer in one or two sentences and name one failure state you would test.

## Common pitfall

Do not copy an API without checking the version, imports, error path, and security boundary. Prefer a small, typed example with one clear owner of state over a clever snippet that hides behaviour.
`;
  if (finance.has(course)) return `
## Apply it

Turn this idea into a one-page decision note: state the time horizon, assumptions, amount at risk, fees or taxes to verify, and what would make you change your mind. Use a worked number rather than a headline return.

## Check yourself

Which part is a fact, which part is an assumption, and which part is a forecast? What downside would you accept, and where would you verify the current Indian rule before acting?

## Safety note

This is educational content, not personalised financial advice. Rates, taxes, charges, eligibility and regulations change; verify the current official source and consult a qualified professional for a consequential decision.
`;
  if (health.has(course)) return `
## Apply it

Write a short practice plan with the starting position, duration or repetitions, rest, and one progression rule. Use a load or intensity that lets you keep the described form; record how the session felt so the next change is deliberate.

## Check yourself

What should you feel, what should you not feel, and what is the first form cue you would correct? Name one easier variation and one reason to stop rather than push through.

## Safety note

This is general education, not diagnosis or individual medical advice. Stop for sharp pain, dizziness, unusual breathlessness, loss of control or worsening symptoms, and seek an appropriately qualified professional when needed.
`;
  if (automotive.has(course)) return `
## Apply it

Make a vehicle-specific checklist before touching the machine: exact model and year, tools, inspection point, safe support, and the result that means “stop and use an authorised workshop.” Record observations rather than guessing from a generic specification.

## Check yourself

Which step is an owner check, which requires a trained technician, and which source confirms the interval or torque value for this exact variant?

## Safety note

Never work under a vehicle supported only by a jack. Follow the manufacturer manual, use rated stands and protective equipment, and stop when a diagnosis or repair exceeds your tools or training.
`;
  return `
## Apply it

Use the lesson in one realistic conversation or scenario. Write what you observed, what you chose to do, and what changed. Keep the exercise small enough to complete in five minutes, then note one question that remains.

## Check yourself

What evidence supports the lesson, what remains uncertain, and what alternative explanation should you consider before drawing a conclusion?

## Common pitfall

Do not turn a useful idea into a universal rule. Context, individual differences and the source's limits matter; describe what you can observe and ask a respectful follow-up when the stakes are meaningful.
`;
}

const changed = [];
for (const file of await files(root)) {
  const course = relative(root, file).split(/[\\/]/)[0];
  let content = await readFile(file, 'utf8');
  if (content.includes('## Apply it')) continue;
  content = content.trimEnd() + '\n' + enrichment(course) + '\n';
  await writeFile(file, content, 'utf8');
  changed.push(relative(process.cwd(), file));
}
console.log(`Enriched ${changed.length} lessons.`);
