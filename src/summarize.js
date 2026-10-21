const usage = require('./usage');

/**
 * Resume `text` em tópicos curtos, no mesmo idioma do texto original, usando
 * gpt-4o-mini. Retorna o resumo (ou null se a chamada falhar) e já registra
 * o custo em usage.js.
 */
async function summarizeText(openai, text, connectionId) {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    temperature: 0,
    messages: [
      {
        role: 'system',
        content:
          'You summarize audio transcripts into a short bulleted list of the key points, ' +
          'in the SAME language as the transcript — never translate it. Each bullet starts ' +
          'with "- " and covers one point, concise but not cryptic. Respond with the bullet ' +
          'list only: no title, no comments, no explanations.',
      },
      { role: 'user', content: text },
    ],
  });

  if (response.usage) {
    usage.recordChatCompletion(connectionId, {
      inputTokens: response.usage.prompt_tokens,
      outputTokens: response.usage.completion_tokens,
    });
  }

  return response.choices[0]?.message?.content?.trim() || null;
}

module.exports = { summarizeText };
