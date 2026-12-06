// AI answer review. Uses the student's own Anthropic API key, stored only in this browser.
let sdk, client, keyUsed;
const SYSTEM = `You are an expert AP and SAT tutor reviewing one practice question a student just answered.
Explain clearly and accurately at a high-school level, in under 220 words:
1. Why the correct answer is correct: the key concept, rule, or calculation, step by step if math.
2. If the student was wrong, the specific misconception behind their choice and why it fails. If right, one deeper insight or a common trap on this topic.
3. One short "exam tip" line for questions like this on the real exam.
Use plain text with **bold** for key terms and "- " bullets where helpful. Do not use headings or LaTeX.`;

function describe(q, ctx, course) {
  const L = 'ABCDEFGH';
  let s = `Course: ${course.name}\nUnit: ${course.units[q.u]}\nQuestion: ${q.q}\n`;
  if (q.type === 'mcq') {
    s += q.ch.map((c, i) => `${L[i]}. ${c}`).join('\n');
    s += `\nCorrect answer: ${L[q.a]}. ${q.ch[q.a]}\nStudent answer: ${ctx.ans == null ? 'skipped' : L[ctx.ans] + '. ' + q.ch[ctx.ans]}`;
  } else if (q.type === 'num') {
    s += `Correct answer: ${q.ans}\nStudent answer: ${ctx.ans ?? 'blank'}`;
  } else {
    s += `Rubric:\n${q.rubric.map(r => `- (${r[0]} pt) ${r[1]}`).join('\n')}\nSample full-credit response: ${q.sample}\nStudent response: ${ctx.ans || '(blank)'}\nPoints earned: ${ctx.pts} of ${q.rubric.reduce((a, r) => a + r[0], 0)}\nFor this FRQ, explain which rubric points the student earned or missed and how to earn the missed ones.`;
  }
  if (q.exp) s += `\nAnswer-key note: ${q.exp}`;
  return s + `\nThe student was ${ctx.ok ? 'correct' : 'incorrect'}.`;
}

window.AI = {
  hasKey: () => !!localStorage.getItem('apexly-anthropic-key'),
  async explain(q, ctx, course, onText) {
    const key = localStorage.getItem('apexly-anthropic-key');
    if (!key) throw new Error('Add your Anthropic API key in Profile & data to turn on AI explanations.');
    if (!sdk) sdk = await import('https://esm.sh/@anthropic-ai/sdk');
    if (!client || keyUsed !== key) { client = new sdk.default({ apiKey: key, dangerouslyAllowBrowser: true }); keyUsed = key; }
    try {
      const stream = client.beta.messages.stream({
        model: 'claude-opus-5-5',
        max_tokens: 8000,
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        output_config: { effort: 'low' },
        system: SYSTEM,
        messages: [{ role: 'user', content: describe(q, ctx, course) }],
      });
      stream.on('text', onText);
      const msg = await stream.finalMessage();
      if (msg.stop_reason === 'refusal') throw new Error('The AI declined to answer this one.');
    } catch (e) {
      const A = sdk.default;
      if (e instanceof A.AuthenticationError) throw new Error('Your API key was rejected. Check it in Profile & data.');
      if (e instanceof A.RateLimitError) throw new Error('Rate limit reached. Wait a moment and try again.');
      if (e instanceof A.APIConnectionError) throw new Error('Could not reach the AI service. Check your connection.');
      throw e;
    }
  },
};
