/**
 * Proposal-stage web essay for HCDE "Following a Concept".
 * Replace the title, paragraphs, structure, and sources as the project develops.
 * Bibliography entries are drafts until real citations are added.
 */
export const conceptEssay = {
  kicker: 'Proposal',
  title: 'Following a Concept',
  paragraphs: [
    `concept: situational awareness, a human or a robot's ability to understand
what's going on, what matters, what might happen next, then acting on the
understanding. it connects robotic sensing to context-sensitive, predictive,
and socially intelligible action`,

    `intellectual problem: "situational awareness" tries to cram a capacity,
mental state, process, and property of a sociotechnical problem into one
concept. It's applicable in a lot of fields (HCI, robotics, aviation, military)
but it's unstable. It assumes there is a situation to be perceived, but what
the situation is, is hard to define, is it objective or subjective, what
entities are relevant, is it instantaneous or over a period of time, etc.
Awareness is also hard to define, is it the internal representation, what does
that look like for humans vs robots vs big systems, what level of understanding
is there, etc.`,

    `dialectic trajectory`,

    `Situational awareness began as an individual operator's mental state:
perceiving, comprehending, and projecting. Ecological, situated, and
distributed-cognition critiques dissolved that boundary, locating awareness in
agent–environment coupling, embodied constraints, and networks of people,
artifacts, and practices. Robotics intensified the problem: awareness became a
property of sociotechnical systems, while assigning it to individual humans
could obscure design failures and redistribute blame. The emerging synthesis
treats awareness as reciprocal and actively designed, with humans and robots
modeling one another and accountability distributed across the system.
Awareness becomes less something possessed than something jointly sustained and
normatively justified.`,

    `Why I chose it: I'm in robotics for my Master's, and I think awareness is a
relevant topic I want to explore further because sensing something and being
aware of something are different. And as robots become smarter and more
prevalent, them interacting with people requires that they be aware of what's
going on. Forms of awareness including scene understanding and multimodal
information processing are things I have worked on in my own research before.`,
  ],
  structure: [
    'Where the concept comes from',
    'A critique',
    'A response',
    'Where this account starts and stops',
  ],
  sources: [
    {
      role: 'Initial formulation',
      citation:
        'Endsley, Mica. (1995). Toward a Theory of Situation Awareness in Dynamic Systems. Human Factors: The Journal of the Human Factors and Ergonomics Society. 37. 32-64. 10.1518/001872095779049543.',
    },
    {
      role: 'Critique',
      citation: 
        'Flach, John. (1995). Situation Awareness: Proceed with Caution. Human Factors: The Journal of the Human Factors and Ergonomics Society. 37. 149-157. 10.1518/001872095779049480. ',
    },
    {
      role: 'Response',
      citation: 
        'Endsley, M. R. (2015). Situation Awareness Misconceptions and Misunderstandings. Journal of Cognitive Engineering and Decision Making, 9(1), 4-32. 10.1177/1555343415572631',
    },
  ],
};
