import OpenAI from 'openai';

function fallbackSummary({ targetRole, skills = [], experience = [] }) {
  const role = targetRole || 'professional';
  const skillText = skills.filter(Boolean).slice(0, 6).join(', ');
  const recentExperience = experience
    .filter((item) => item.role || item.company)
    .slice(0, 2)
    .map((item) => [item.role, item.company].filter(Boolean).join(' at '))
    .join(' and ');

  return [
    `Results-driven ${role} with hands-on experience${recentExperience ? ` as ${recentExperience}` : ''}.`,
    skillText ? `Skilled in ${skillText}, with a focus on practical execution and measurable impact.` : 'Strong collaborator with a track record of learning quickly and delivering reliable work.',
    'Known for clear communication, ownership, and turning complex requirements into polished outcomes.'
  ].join(' ');
}

export async function generateSummary(resume) {
  if (!process.env.OPENAI_API_KEY) {
    return fallbackSummary(resume);
  }

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const prompt = `
Write a concise, ATS-friendly resume summary in 3 sentences.
Avoid first-person pronouns.
Target role: ${resume.targetRole || 'Not specified'}
Skills: ${(resume.skills || []).join(', ') || 'Not specified'}
Experience: ${JSON.stringify(resume.experience || [])}
Projects: ${JSON.stringify(resume.projects || [])}
`;

  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: 'You write polished professional resume summaries.' },
      { role: 'user', content: prompt }
    ],
    temperature: 0.4,
    max_tokens: 180
  });

  return response.choices[0]?.message?.content?.trim() || fallbackSummary(resume);
}
