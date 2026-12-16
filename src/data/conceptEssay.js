/**
 * Following a Concept web essay.
 * Five sections, in order. Each has paragraphs and, optionally, its own bibliography (sources).
 * A source is { citation, annotation, href? }. annotation is the annotated-bibliography note, shown as a bullet under the citation.
 * A section may also have terms: [{ term, definition }], shown as a two-column table after its paragraphs.
 * The introduction keeps the current draft. Fill the other sections in here.
 */
export const conceptEssay = {
  title: 'Following a Concept',
  sections: [
    {
      slug: 'introduction',
      title: 'Concept: Situational Awareness',
      paragraphs: [
        `Situational Awareness is first formally defined as knowing what's going on, what matters, and what's about to happen. (Endsley 1995)`,

`Its intellectual problem is that it tries to cram a mental state (Endsley 1995), process (Smith & Hancock 1995), and property of whole systems (Stanton et al. 2006) into one concept. It's also not clear what 'the situation' is, or what 'awareness' looks like for a person versus a robot versus a team. So the dialectical trajectory this essay is following is: where does SA actually live and how has it evolved over time?"`,

`Scope:`,

`The scope of this essay starts at Endsley (1995), where situation awareness became a formal theory, building on her 1987-88 SAGAT work that first made it measurable. It ends at Laine et al. (2024), where an AI model itself becomes the agent whose awareness is judged. Earlier work, like Spick (1988), and the SAGAT papers, appears only as background.`,

`The essay is bounded by its question, not by a type of machine. It asks how situational awareness is defined, measured and attributed, first in humans, then in human-robot teams, then in learned models: through behavior and, for learned models, increasingly through their internals. It does not ask whether machine cognition works like human cognition, or whether a model is conscious or 'aware' in any deeper sense. Bringing AI in raises those questions, but they are a separate debate.`,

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
            "Endsley's definition: the perception of the elements in the environment within a volume of time and space, the comprehension of their meaning, and the projection of their status in the near future (Endsley, 1995, p. 36). Laine et al. (2024) use SA more narrowly: a model's knowledge of itself and its circumstances.",
        },
        {
          term: 'SAGAT',
          definition:
            "Situation Awareness Global Assessment Technique: Endsley's (1988b) method for measuring SA. A simulation is frozen at random points, the displays are blanked, and the operator answers questions on all three levels. Those answers are then compared with what was actually happening.",
        },
        {
          term: 'Agent',
          definition:
            "An actor that perceives and acts within a system, either a human or non-human/machine",
        },
        {
          term: 'Mental Model',
          definition:
            "An operator's long-term understanding of how a system works. It shapes SA but isn't the same thing (Endsley, 1995).",
        },
        {
          term: 'Learned Robot',
          definition:
            "A robot or model whose behavior comes from training on data rather than manually programmed rules, its comprehension isn't readable by default.",
        },
        {
          term: 'Level 1 / 2 / 3 concepts',
          definition:
            "Underwood (1957)'s model of concepts: a Level 1 concept is an operational definition of something the experimenter controls, Level 2 describes a phenomenon, and Level 3 is a hypothesized cause. Not to be confused with Endsley's three levels of SA.",
        },
        {
          term: 'Interpretability',
          definition:
            "Methods that read or edit a learned model's internal representations",
        },
      ],
    },
    {
      slug: 'thesis',
      title: 'Thesis',
      paragraphs: [
        `Situational awareness began as an informal term in aviation and military settings. 
Mica Endsley introduced SA with its measure (1987-88), built the theory (1995), tested it on incident data (1996), and clarified it against later critiques (2000). She traces the earliest discussions to "the pilot community, going back as far as World War I" (Endsley, 2000), and Spick's The Ace Factor (1988) shows how central the idea was to air combat. 

“In the flight environment, the safe operation of the aircraft in a manner consistent with the pilot's goals is highly dependent on a current assessment of the changing situation, including details of the aircraft's operational parameters, external conditions, navigational information, other aircraft, and hostile factors. Without this awareness (which needs to be both accurate and complete), the aircrew will be unable to effectively perform their functions. Indeed, as will be discussed further, even small lapses in SA can have catastrophic repercussions.”

In 1995, Endsley turned it into a formal model: SA is "the perception of the elements in the environment within a volume of time and space, the comprehension of their meaning, and the projection of their status in the near future" (Endsley 1995). 

Endsley (1995) formalized SA as three levels:
**Level 1: Perception**
- noticing the relevant elements & their status
- analogous to seeing the words in a book
- accounts for 76% of pilot SA errors (Jones & Endsley 1996)
**Level 2: Comprehension**
- understanding the elements together and judging their relevance for your goals
- analogous to reading comprehension
- accounts for 20% of pilot SA errors (Jones & Endsley 1996)
**Level 3: Projection**
- using that understanding to predict what the elements will do soon
- analogous to guessing what happens in the next chapter
- accounts for 3.4% of pilot SA errors (Jones & Endsley 1996)

In her 1995 model of the overall decision making process model (Figure 1), SA feeds into decision-making, which feeds into action, and the three are drawn as separate stages. Endsley deliberately separated situational awareness and decision making, as it is entirely possible to have perfect SA, yet make an incorrect decision. (Endsley, 2000)

In a separate study of aircraft accidents, 26.6% of the human-error accidents involved poor decisions made with adequate SA (Endsley, 1995b, as cited in Endsley, 2000).
Keeping SA separate made it measurable. Her SAGAT method (Endsley, 1988) freezes a simulation, blanks the displays, and checks the operator's answers against what was actually happening. That measurability is what made Endsley's model the standard.
`
      ],
      sources: [
        {
          citation: "Spick, M. (1988). The ace factor: Air combat and the role of situational awareness. Annapolis, MD: Naval Institute Press.",
          annotation: "pre-theory origin in aviation, used with Endsley 2000 for where the term came from.",
        },
        {
          citation: "Endsley, Mica R.. “Situation awareness global assessment technique (SAGAT).” Proceedings of the IEEE 1988 National Aerospace and Electronics Conference (1988): 789-795 vol.3. https://ieeexplore.ieee.org/document/195097",
          annotation: "introduces SAGAT, the measure the 1995 theory grows out of",
        },
        {
          citation: "Endsley, M. R. (1995). Toward a Theory of Situation Awareness in Dynamic Systems. Human Factors: The Journal of the Human Factors and Ergonomics Society, 37(1), 32-64. https://doi.org/10.1518/001872095779049543",
          annotation: "the anchor text that formalizes the SA model and the decision making process model",
        },
        {
          citation: "Jones, Debra & Endsley, Mica. (1996). Sources of situation awareness errors in aviation. Aviation, space, and environmental medicine. 67. 507-12. https://pubmed.ncbi.nlm.nih.gov/8827130/",
          annotation: "tests the model on incident reports",
        },
        {
          citation: "Endsley, Mica R.. “Theoretical Underpinnings of Situation Awareness, A Critical Review.” (2000). https://www.researchgate.net/publication/230745477_Theoretical_underpinnings_of_situation_awareness_A_critical_review",
          annotation: "clarifies and extends the 1995 model, source for SA's origins alongside Spick.",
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
          annotation: '',
        },
        {
          citation:
            'Smith, Kip & Hancock, Peter. (1995). Situation Awareness Is Adaptive, Externally Directed Consciousness. Human Factors: The Journal of the Human Factors and Ergonomics Society. 37. 137-148. 10.1518/001872095779049444.',
          annotation: '',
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
          annotation: '',
        },
        {
          citation:
            'Stanton NA, Stewart R, Harris D, Houghton RJ, Baber C, McMaster R, Salmon P, Hoyle G, Walker G, Young MS, Linsell M, Dymott R, Green D. Distributed situation awareness in dynamic systems: theoretical development and application of an ergonomics methodology. Ergonomics. 2006 Oct 10-22;49(12-13):1288-311. doi: 10.1080/00140130600612762. PMID: 17008257.',
          annotation: '',
        },
        {
          citation:
            'Drury, J. , Scholtz, J. and Yanco, H. (2003), Awareness in Human-Robot Interactions, System, Man, and Cybernetics Conference 2003, Washington, DC, USA, [online], https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=50784',
          annotation: '',
        },
        {
          citation:
            'Endsley, M. R. (2015). Situation Awareness Misconceptions and Misunderstandings. Journal of Cognitive Engineering and Decision Making, 9(1), 4-32. 10.1177/1555343415572631',
          annotation: '',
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
          annotation: '',
        },
        {
          citation:
            'Brohan et al. RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control',
          annotation: '',
        },
        {
          citation:
            'Ren et al. 2023, "Robots That Ask For Help" (CoRL)',
          annotation: '',
        },
        {
          citation:
            'Endsley 2023, "Supporting human-AI teams: Transparency, explainability, and situation awareness,"',
          annotation: '',
        },
        {
          citation:
            'Laine et al. 2024, "Me, Myself, and AI" (NeurIPS)',
          annotation: '',
        },
      ],
    },
  ],
};

export function sectionPath(slug) {
  return slug === 'introduction' ? '/following-a-concept' : `/following-a-concept/${slug}`;
}
