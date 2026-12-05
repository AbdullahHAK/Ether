/**
 * ETHER Journal — original short articles, read in an in-page modal.
 * Written for this concept; reflective, non-clinical and claim-free.
 */

export type JournalVisual = 'attention' | 'evening' | 'ritual'

export type Article = {
  id: string
  category: string
  title: string
  excerpt: string
  readingTime: string
  visual: JournalVisual
  /** Paragraphs. A paragraph starting with "## " renders as a sub-heading. */
  body: string[]
}

export const articles: Article[] = [
  {
    id: 'reclaiming-attention',
    category: 'Focus',
    title: 'Reclaiming your attention in a distracted world.',
    excerpt:
      'Attention is not something you lack. It is something that gets spent for you — unless you decide where it goes first.',
    readingTime: '4 min read',
    visual: 'attention',
    body: [
      'Most of us do not run out of attention. We run out of unclaimed attention. By the time we sit down to do the thing that matters, our focus has already been spread thin across a dozen small requests: a message, a headline, a notification that turned out to be nothing.',
      'The answer is rarely more willpower. It is usually a little more structure — a few decisions made in advance, so you do not have to make them again in the moment.',
      '## Decide before you begin',
      'Before you open anything, write a single sentence: what would make the next hour feel well spent? It sounds small. It is. That is the point. A clear intention gives your attention somewhere to return to when it wanders — and it will wander.',
      '## Make distraction slightly inconvenient',
      'You do not need to delete every app. Try moving your phone to another room, closing tabs you are not using, or putting your work in full-screen. Each small barrier buys you a moment to notice the urge before acting on it.',
      '## Work in rounds, not marathons',
      'Attention moves in waves. Rather than fighting that, work with it: a focused round of twenty-five to fifty minutes, then a genuine pause. Stand up. Look at something far away. Let your mind breathe before the next round.',
      'Reclaiming attention is not a single act. It is a habit of returning — gently, and as often as you need to.',
    ],
  },
  {
    id: 'slowing-down-before-sleep',
    category: 'Sleep',
    title: 'The importance of slowing down before sleep.',
    excerpt:
      'Evenings are often the fastest part of the day. A slower last hour can change how the whole night feels.',
    readingTime: '5 min read',
    visual: 'evening',
    body: [
      'We often treat sleep like a switch: work, scroll, lights off, and expect to drift off right away. But the mind does not always keep up with the lights. The pace of the evening tends to follow us to bed.',
      'Slowing down is less about doing something special and more about doing fewer things, more gently.',
      '## Create a last hour',
      'Choose a time each evening when the day officially ends. After that, nothing new comes in: no new tasks, no new problems to solve. You are not ignoring the world. You are simply closing the door until morning.',
      '## Lower the light, lower the volume',
      'Dim the room. Turn the brightness of your screens down, or set them aside. Choose quieter sounds — a soft soundscape, a slow piece of music, or simply the room as it is.',
      '## Put thoughts somewhere',
      'If your mind keeps returning to tomorrow, give those thoughts a place to land. A short list on paper tells your mind the ideas are safe and do not need to be rehearsed all night.',
      '## Be kind about it',
      'Some nights will still be restless. That is part of being human. The aim is not a perfect routine but a softer transition — a familiar signal that the day is done and you are allowed to rest.',
      'If sleep difficulties are persistent or affecting your daily life, it is worth speaking with a healthcare professional.',
    ],
  },
  {
    id: 'small-rituals',
    category: 'Daily',
    title: 'Small rituals, meaningful change.',
    excerpt:
      'Change rarely arrives all at once. It accumulates — one small, repeated moment at a time.',
    readingTime: '3 min read',
    visual: 'ritual',
    body: [
      'There is a quiet difference between a routine and a ritual. A routine is something you get through. A ritual is something you return to, with a little more care each time.',
      'The good news is that rituals can be tiny. In fact, they work best that way.',
      '## Anchor it to something you already do',
      'Three slow breaths after you close your laptop. A minute at the window before your first coffee. One sentence in a notebook before bed. Linking a new ritual to an existing moment makes it far easier to remember.',
      '## Keep it small enough to keep',
      'If a ritual feels like a chore on a difficult day, it is too big. Shrink it until you could do it on your worst day. You can always do more on a good one.',
      '## Notice, rather than measure',
      'Not everything needs to be tracked. Sometimes it is enough to notice how you feel before and after. Over weeks, those small observations become a kind of evidence — a reminder that the moments are worth keeping.',
      'Meaningful change is often just a small thing, repeated with intention.',
    ],
  },
]
