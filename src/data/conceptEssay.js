/**
 * Following a Concept web essay.
 * Five sections, in order. Each has paragraphs and its own bibliography.
 * A source is { citation, href?, note? }. note is an optional annotation shown under the citation.
 * A section may also have terms: [{ term, definition }], shown as a two-column table after its paragraphs.
 * The introduction keeps the current draft. Fill the other sections in here.
 */
export const conceptEssay = {
  title: 'Following a Concept',
  sections: [
    {
      slug: 'introduction',
      title: 'Introduction',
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

        `1. Thesis: Endsley's model of SA as a mental state inside one operator.
2. Antithesis: critics argue that the head is the wrong place to look, and that awareness depends on the relationship between an agent and its environment.
3. Synthesis: distributed SA spreads awareness across people, tools, and robots, though Endsley and her critics still disagree about it.
4. New thesis: learned robots have no clear perceive, comprehend, project steps you can inspect, so awareness gets redesigned as something robots show, calibrate, and share with people. The term also starts to describe AI systems themselves, which starts the cycle again.`,

        `Why I chose it: I'm in robotics for my Master's, and I think awareness is a
relevant topic I want to explore further because sensing something and being
aware of something are different. And as robots become smarter and more
prevalent, them interacting with people requires that they be aware of what's
going on. Forms of awareness including scene understanding and multimodal
information processing are things I have worked on in my own research before.`,
      ],
      terms: [
        {
          term: 'Situational awareness (SA)',
          definition:
            "A human or a robot's ability to understand what is going on, what matters, and what might happen next, then act on that understanding.",
        },
        {
          term: 'Distributed SA',
          definition:
            'Awareness spread across people, tools, and robots in a system, rather than held by one individual.',
        },
      ],
      sources: [
        {
          citation:
            'Endsley, Mica. (1995). Toward a Theory of Situation Awareness in Dynamic Systems. Human Factors: The Journal of the Human Factors and Ergonomics Society. 37. 32-64. 10.1518/001872095779049543.',
        },
        {
          citation:
            'Flach, John. (1995). Situation Awareness: Proceed with Caution. Human Factors: The Journal of the Human Factors and Ergonomics Society. 37. 149-157. 10.1518/001872095779049480. ',
        },
        {
          citation:
            'Endsley, M. R. (2015). Situation Awareness Misconceptions and Misunderstandings. Journal of Cognitive Engineering and Decision Making, 9(1), 4-32. 10.1177/1555343415572631',
        },
      ],
    },
    {
      slug: 'thesis',
      title: 'Thesis',
      paragraphs: [`SA started as an informal term in aviation and military settings, where it described a pilot's sense of what was happening around them. Endsley (1995) turned it into a formal model with three levels: perceiving elements in the environment, comprehending what they mean, and projecting what they will do next. In her model, SA is a state of knowledge inside one operator, separate from the decisions and actions it feeds into. That made SA something you could define, measure, and design for, and it became the standard version of the concept.`],
      sources: [
        {
          citation:
            'Endsley, Mica. (1995). Toward a Theory of Situation Awareness in Dynamic Systems. Human Factors: The Journal of the Human Factors and Ergonomics Society. 37. 32-64. 10.1518/001872095779049543.',
        },
      ],
    },
    {
      slug: 'antithesis',
      title: 'Antithesis',
      paragraphs: ['Critics argued that putting SA inside the head misses how awareness actually works. Flach (1995) warned that SA can become a label that explains itself: we say someone made a mistake because they "lost SA," but that only renames the problem. Smith and Hancock (1995) moved SA out of the head and into the relationship between an agent and its environment. They define it as "adaptive, externally directed consciousness." Here awareness is not a stored picture of the world but something that happens while an agent acts in it.'],
      sources: [
        {
          citation:
            'Flach, John. (1995). Situation Awareness: Proceed with Caution. Human Factors: The Journal of the Human Factors and Ergonomics Society. 37. 149-157. 10.1518/001872095779049480. ',
        },
        {
          citation:
            'Smith, Kip & Hancock, Peter. (1995). Situation Awareness Is Adaptive, Externally Directed Consciousness. Human Factors: The Journal of the Human Factors and Ergonomics Society. 37. 137-148. 10.1518/001872095779049444.',
        },
        {
          citation:
            'Suchman, Lucy. (1987). Chapter 3: Plans. From Plans and Situated Actions.',
        },
      ],
    },
    {
      slug: 'synthesis',
      title: 'Synthesis',
      paragraphs: ['Later work spread awareness across whole systems. Drury, Scholtz and Yanco (2003) brought robots into it, defining awareness in human-robot interaction as running in both directions, between humans and robots, but not in the same way for each. Stanton et al. (2006) described distributed SA "as a dynamic and collaborative process binding agents together on tasks on a moment-by-moment basis," where each agent holds different but compatible awareness. In 2015, Endsley defended her model against these critiques and Stanton, Salmon and Walker answered back. Twenty years on, the two sides still disagree about where SA lives.'],
      sources: [
        {
          citation:
            'Hutchins, Edwin. Cognition in the Wild. MIT Press, 1995.',
        },
        {
          citation:
            'Stanton NA, Stewart R, Harris D, Houghton RJ, Baber C, McMaster R, Salmon P, Hoyle G, Walker G, Young MS, Linsell M, Dymott R, Green D. Distributed situation awareness in dynamic systems: theoretical development and application of an ergonomics methodology. Ergonomics. 2006 Oct 10-22;49(12-13):1288-311. doi: 10.1080/00140130600612762. PMID: 17008257.',
        },
        {
          citation:
            'Drury, J. , Scholtz, J. and Yanco, H. (2003), Awareness in Human-Robot Interactions, System, Man, and Cybernetics Conference 2003, Washington, DC, USA, [online], https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=50784',
        },
        {
          citation:
            'Endsley, M. R. (2015). Situation Awareness Misconceptions and Misunderstandings. Journal of Cognitive Engineering and Decision Making, 9(1), 4-32. 10.1177/1555343415572631',
        },
      ],
    },
    {
      slug: 'new-thesis',
      title: 'New Thesis',
      paragraphs: [`Learned robots make the question harder. Models like RT-2 (Brohan et al. 2023) go straight from pixels to actions, with no perceive, comprehend, project steps you can inspect. So awareness gets redesigned as something robots show and share. Ren et al. (2023) build robots that "know when they don't know, and ask for help when needed." Chen et al. (2018) argue that "in the human–agent team, SA is bidirectional," and Dragan et al. (2013) say robot motion "must be legible, or intent-expressive." Suchman (2007) carries her critique of plans into robots, a reminder that this awareness is still situated. Finally, Laine et al. (2024) use "situational awareness" for "a model's knowledge of itself and its circumstances, which starts the cycle again with a new kind of agent."`],
      sources: [
        {
          citation:
            'Suchman, Lucy. (2007). Human-Machine Reconfigurations: Plans and Situated Actions.',
          href: 'https://seeingcollaborations.wordpress.com/wp-content/uploads/2014/08/suchman_humanmachinereconfigurations.pdf',
        },
        {
          citation:
            'Brohan et al. RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control',
        },
        {
          citation:
            'Ren et al. 2023, "Robots That Ask For Help" (CoRL)',
        },
        {
          citation:
            'Endsley 2023, "Supporting human-AI teams: Transparency, explainability, and situation awareness,"',
        },
        {
          citation:
            'Laine et al. 2024, "Me, Myself, and AI" (NeurIPS)',
        },
      ],
    },
  ],
};

export function sectionPath(slug) {
  return slug === 'introduction' ? '/following-a-concept' : `/following-a-concept/${slug}`;
}
