import { getLastTopic } from '@/app/storage.js';

export function nextLesson(mod, completed) {
  const available = mod.topics.filter(t => t.hasContent && t.id !== mod.overviewId && !t.id.endsWith('gesamtansicht'));
  const last = getLastTopic();
  const open = available.filter(t => !completed.includes(t.id));
  return open.find(t => last?.moduleId === mod.id && t.id === last.topicId) ?? open[0] ?? available[0];
}
