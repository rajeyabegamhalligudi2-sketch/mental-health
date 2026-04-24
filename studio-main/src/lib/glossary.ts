/**
 * @fileOverview A glossary of mental health and disaster resilience terms.
 * Used to provide detailed explanations for keywords within the forum and chat.
 */

export interface GlossaryTerm {
  term: string;
  definition: string;
  category: 'Mental Health' | 'Resilience' | 'Protocol';
}

export const WELLNESS_GLOSSARY: GlossaryTerm[] = [
  {
    term: 'CBT',
    termFull: 'Cognitive Behavioral Therapy',
    definition: 'A type of psychotherapeutic treatment that helps people learn how to identify and change destructive or disturbing thought patterns that have a negative influence on behavior and emotions.',
    category: 'Mental Health'
  },
  {
    term: 'Burnout',
    definition: 'A state of emotional, physical, and mental exhaustion caused by excessive and prolonged stress. It occurs when you feel overwhelmed, emotionally drained, and unable to meet constant demands.',
    category: 'Mental Health'
  },
  {
    term: 'MSDMA',
    termFull: 'Meghalaya State Disaster Management Authority',
    definition: 'The regional authority responsible for implementing disaster management plans, focusing on risk reduction, preparedness, and psychological first aid during environmental crises.',
    category: 'Protocol'
  },
  {
    term: 'PFA',
    termFull: 'Psychological First Aid',
    definition: 'An evidence-informed modular approach to help children, adolescents, adults, and families in the immediate aftermath of disaster and terrorism.',
    category: 'Resilience'
  },
  {
    term: 'Grounding',
    definition: 'A therapeutic technique that involves doing activities that "ground" or keep you in the present moment to help you manage overwhelming feelings or intense anxiety.',
    category: 'Mental Health'
  },
  {
    term: 'ANTs',
    termFull: 'Automatic Negative Thoughts',
    definition: 'Small, cynical, and pessimistic thoughts that pop into your head throughout the day, often linked to depression and anxiety.',
    category: 'Mental Health'
  },
  {
    term: 'Stigma',
    definition: 'The negative social attribute or "mark of shame" often associated with mental health conditions, which MindCampus Connect aims to eliminate through open peer support.',
    category: 'Mental Health'
  }
].map(item => ({ ...item, termFull: (item as any).termFull || item.term }));
