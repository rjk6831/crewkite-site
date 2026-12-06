const disclosure = 'Local model benchmarking is ongoing. On our multi-file coding task, CrewKite has not yet demonstrated repeatable end-to-end completion with the tested 20B model at 8K context.';

export function hasLocalDisclosure(html) {
  return html.includes(disclosure);
}
