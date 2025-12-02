import { z } from 'zod';

const chatSchema = z.object({
  prompt: z.string().min(1),
  context: z.array(z.string()).default([]),
});

const trainingSchema = z.object({
  datasetUrl: z.string().url(),
  modelType: z.enum(['nlp', 'vision', 'multimodal']),
});

export function generateCompletion(payload) {
  const { prompt, context } = chatSchema.parse(payload);
  const contextJoined = context.length ? `\nContext: ${context.join(' | ')}` : '';
  return {
    content: `AI Response to: ${prompt}${contextJoined}`,
    model: 'demo-transformer-v1',
    safety: {
      piiScan: 'passed',
      toxicity: 'passed',
    },
  };
}

export function scheduleTrainingJob(payload) {
  const { datasetUrl, modelType } = trainingSchema.parse(payload);
  const jobId = `job_${Date.now()}`;
  return {
    jobId,
    status: 'scheduled',
    message: `Training job queued for ${modelType} model using dataset ${datasetUrl}`,
  };
}
