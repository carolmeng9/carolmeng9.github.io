/**
 * Following a Concept web essay.
 * Five sections, in order. Each has paragraphs and, optionally, its own bibliography (sources).
 * A source is { citation, annotation, href? }. annotation is the annotated-bibliography note, shown as a bullet under the citation.
 * Each paragraph string is rendered as Markdown (bold, lists, links). Put a blank line between blocks.
 * A section may also have footnotes: ['text', ...], numbered (1), (2), ... and shown under its paragraphs.
 * Mark the spot in a paragraph with "(1)" yourself; the numbers follow the array order.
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
Mica Endsley introduced SA with its measure (1987-88), built the theory (1995), tested it on incident data (1996), and clarified it against later critiques (2000). She traces the earliest discussions to "the pilot community, going back as far as World War I" (Endsley, 2000), and Spick's The Ace Factor (1988) shows how central the idea was to air combat. `,

`“In the flight environment, the safe operation of the aircraft in a manner consistent with the pilot's goals is highly dependent on a current assessment of the changing situation, including details of the aircraft's operational parameters, external conditions, navigational information, other aircraft, and hostile factors. Without this awareness (which needs to be both accurate and complete), the aircrew will be unable to effectively perform their functions. Indeed, as will be discussed further, even small lapses in SA can have catastrophic repercussions.”`,

`In 1995, Endsley turned it into a formal model: SA is "the perception of the elements in the environment within a volume of time and space, the comprehension of their meaning, and the projection of their status in the near future" (Endsley 1995).`,

`Endsley (1995) formalized SA as three levels:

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
- accounts for 3.4% of pilot SA errors (Jones & Endsley 1996)`,

`In her 1995 model of the overall decision making process model (Figure 1), SA feeds into decision-making, which feeds into action, and the three are drawn as separate stages. Endsley deliberately separated situational awareness and decision making, as it is entirely possible to have perfect SA, yet make an incorrect decision. (Endsley, 2000)`,

`In a separate study of aircraft accidents, 26.6% of the human-error accidents involved poor decisions made with adequate SA (Endsley, 1995b, as cited in Endsley, 2000).
Keeping SA separate made it measurable. Her SAGAT method (Endsley, 1988) freezes a simulation, blanks the displays, and checks the operator's answers against what was actually happening. That measurability is what made Endsley's model the standard.`,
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
      paragraphs: [
        `Critics argued that putting SA inside the head misses how awareness actually works. Each critique goes after a different part of Endsley's model.

Flach (1995): what SA explains
Flach accepts SA as a description of something real but rejects it as a cause. 

Calling loss of SA the leading cause of human error in aviation mishaps, he argues, 'might be criticized as circular reasoning: How does one know that SA was lost? Because the human responded inappropriately. Why did the human respond inappropriately? Because SA was lost' (pp. 150–151). The trouble starts "when SA is considered to be an object within the cognitive agent," because then "SA is presented as the cause of itself" (p. 149). He even asks whether the term just illustrates "the tendency of applied cognitive psychology to coin new terminology in the face of ill-understood issues" (Sarter & Woods, 1991, p. 45, as cited in Flach, 1995, p. 151). (1)
His answer is that SA still has value, just not as an explanation. As a cause, it "does not lead to testable hypotheses but only to circular arguments. As scientists, we cannot afford to be seduced by this simple, intuitive, easy-to-understand wrong answer" (p. 155). As a description, it points to the tight coupling between perception, decision and action, and it "encourages a deep appreciation for the rich interactions between human and environment" (p. 155). Flach wants researchers to study how the design of a system shapes that coupling, because "SA is not an answer but a real and important question" (p. 155).
`,

`Smith & Hancock: where SA happens.

Smith and Hancock (1995) write, 'We propose that SA be defined as adaptive, externally directed consciousness' (p. 138). They don't set themselves up as opponents of Endsley: "Lest we be viewed as mere critics, we are the first to acknowledge that our definition of SA draws heavily on previous work, especially Endsley's" (p. 145). Their target is her early formulation, which "equates SA directly with 'an important component of…performance'" and calls it "the pilot's internal model of the world around him at any point in time" (p. 145, quoting Endsley, 1988, p. 97). Tying SA to an internal model, they warn, risks letting it "degenerate rapidly into 'whatever is inside your (skilled) head.'" They also find the model internally inconsistent. The three levels "sound very similar to three stages of information processing," so "it is inconsistent to define SA in terms of three levels of processing while equating it with momentary knowledge" (p. 145).

Their alternative moves SA's standard out of the head. (figure 2) SA "presumes adaptation of a particular kind," which aviators call having the "right stuff." That implies "a specification of the task the agent is to perform and of measures for evaluating that performance," so SA is "adaptation to a singular source of constraint: a normative arbiter that defines the stuff that is right" (p. 139). "In aviation, that arbiter is the FAA, whose prime directives include maintaining separation between aircraft (p. 143)." Crucially, "the goal of the behavior that SA directs must reside in the task environment rather than in the agent's head," because "if the agent were to dictate private, incontestable (but dynamic) goals, SA would always be perfect because whatever was perceived would be that goal" (p. 139). Their example is a parking lot. Scanning it with no stated goal is "introspection, which is not SA," but once you say "I'm looking for my car," your performance can be judged (p. 140). In their words, "without the normative focus of an externally specified goal, SA degenerates into introspection" (p. 140).

SA is therefore not a store of knowledge but an ongoing relationship. It "is a dynamic concept that exists at the interface between the agent and its environment," with "the arbiter and its dicta residing in the task environment" (p. 139). It is "specified by the invariant at the core of an adapted agent's perception-action cycle" (p. 141), meaning an ongoing coupling with the world rather than momentary knowledge. Where Flach questioned what SA explains, Smith and Hancock question where it lives. Their answer is in the interaction between agent and situation, not inside the agent alone.
`,
      ],
      footnotes: [
        `Flach builds this argument on Underwood's (1957) levels of psychological concepts, which are unrelated to Endsley's three levels of SA. A Level 2 concept "merely identifies the phenomenon" and implies "not one thing about a causal process." A Level 3 concept applies the same name "to a hypothetical process, state, or capacity as a cause for the observations indicating the phenomenon" (Underwood, 1957, as cited in Flach, 1995, p. 150). Flach treats SA as legitimate at Level 2 and circular at Level 3.`,
      ],
      sources: [
        {
          citation: "Flach, J. M. (1995). Situation Awareness: Proceed with Caution. Human Factors: The Journal of the Human Factors and Ergonomics Society, 37(1), 149-157. https://doi.org/10.1518/001872095779049480",
          annotation: "argues that SA works as a description of behavior but becomes circular when it's used as a cause",
        },
        {
          citation: "Smith, K., & Hancock, P. A. (1995). Situation Awareness Is Adaptive, Externally Directed Consciousness. Human Factors: The Journal of the Human Factors and Ergonomics Society, 37(1), 137-148. https://doi.org/10.1518/001872095779049444",
          annotation: "defines SA as 'adaptive, externally directed consciousness' (p.138). they put the standard for good SA in the task environment",
        },
      ],
    },
    {
      slug: 'synthesis',
      title: 'Synthesis',
      paragraphs: [
        `The critics moved the standard for SA out of the head, and the next decade of research followed them. Two lines of work took up the question of where SA lives: human-robot interaction and systems ergonomics.

Drury, Scholtz and Yanco (2003) came at it from human-robot interaction. Studying robot teams in the AAAI-2002 Robot Rescue Competition, they traced critical incidents to gaps in awareness. At the rescue competition, most of the critical incidents (e.g., damage done by robots to the test arena) were directly attributable to lack of one or more kinds of HRI awareness. Because awareness between humans and robots runs differently in each direction, they called it "non-symmetrical." In the simplest case, it is "the understanding that the human has of the location, activities, status, and surroundings of the robot; and the knowledge that the robot has of the human's commands necessary to direct its activities and the constraints under which it must operate." They then split awareness into five types: human-robot, robot-human, human-human, robot-robot, and the humans' overall mission awareness. Awareness was no longer one person's mental state. It was a set of relations between agents who know different things, and a robot could be one of those agents.

Stanton and colleagues (2006) took this to the whole system. Drawing on the distributed-cognition tradition (Hutchins, 1995), they propose that "agents within a system each hold their own situation awareness, which may be very different from (although compatible with) that of other agents," making SA "a dynamic and collaborative process binding agents together on tasks on a moment-by-moment basis" (p. 1288). Their agents include machines. "SA is held by human and non-human agents," since technological artefacts have some SA, "at least in the sense that they are holders of contextually relevant information" (p. 1290). Information can sit in a gas analyser, a display or a radio call rather than in anyone's head, and the system as a whole is what's aware.

Endsley (2015) answered twenty years of criticism directly. She argued that the three levels "represent ascending levels of SA, not linear stages" (p. 8): someone who understands the situation has better SA than someone who can only read the data, but the levels need not happen in sequence. Because her 1995 model stresses how much context shapes decisions, she said, "it is not strictly an 'in the head' model, divorced from the situations and contexts in which people find themselves" (p. 16).

Stanton, Salmon and Walker (2015) argued that it is 'easy for the research community to fall into the fallacy of the linear flow of the Endsley model based on the original paper,' and that the real issue is 'the ability of the three-level model to cope with' its subtleties. Their experiment showed that distributed teams planned a mission using voice only, voice and video, voice and data, or all three, and were tested with SAGAT. Against their hypothesis, SAGAT scores got worse as the media got richer, because "the artefacts in the system hold the information." People let the shared workspace remember for them, so the SA "held 'in-the-heads' of participants, as scored by the SAGAT approach," looked poor even though the system worked. Taken at face value, the scores would have recommended the poorest medium. Their alternative is to stop analyzing the person and "look instead at the interactions or transactions that take place between actors." This also sidesteps the problem that we can never fully know what is going on in people's minds. They called distributed SA "a new paradigm," noted that "paradigm owners tend to resist change," and ended by asking readers to "decide for themselves."

Neither side won. The exchange left a working settlement: SA has a part in the head that Endsley's tools can measure, and a part spread across people and artefacts that only shows up in how the system works together. Stanton's experiment also echoes Smith and Hancock and Flach: what counts as good SA depends on where you look and what standard you judge it by.
`
      ],
      sources: [
        {
          citation: "Stanton NA, Stewart R, Harris D, et al. Distributed situation awareness in dynamic systems: theoretical development and application of an ergonomics methodology. Ergonomics. 2006;49(12-13):1288-1311. doi:10.1080/00140130600612762",
          annotation: "moves SA out of individual heads into the system (distributed SA)",
        },
        {
          citation: "Stanton, N. A., Salmon, P. M., & Walker, G. H. (2015). Let the Reader Decide: A Paradigm Shift for Situation Awareness in Sociotechnical Systems: A Paradigm Shift for Situation Awareness in Sociotechnical Systems. Journal of Cognitive Engineering and Decision Making, 9(1), 44-50. https://doi.org/10.1177/1555343414552297",
          annotation: "claims a new paradigm and rejects the linear reading of Endsley's model, its SAGAT study found that 'artefacts in the system hold the information.'",
        },
        {
          citation: "Endsley, M. R. (2015). Situation Awareness Misconceptions and Misunderstandings. Journal of Cognitive Engineering and Decision Making, 9(1), 4-32. https://doi.org/10.1177/1555343415572631",
          annotation: "",
        },
        {
          citation: "J. L. Drury, J. Scholtz and H. A. Yanco, Awareness in human-robot interactions, SMC'03 Conference Proceedings. 2003 IEEE International Conference on Systems, Man and Cybernetics. Conference Theme - System Security and Assurance (Cat. No.03CH37483), Washington, DC, USA, 2003, pp. 912-918 vol.1, doi: 10.1109/ICSMC.2003.1243931.",
          annotation: "bridges to robots. splits awareness into non-symmetrical human-robot types",
        },
      ],
    },
    {
      slug: 'new-thesis',
      title: 'New Thesis',
      paragraphs: [
        `That settlement matters once robots become agents in the system rather than displays. If awareness is shared across a team, the robot's share has to be readable by the humans in it, and since awareness can't be inspected level by level, the robot has to show it through how it moves and when it asks for help. 
Robotics has started building for this. Dragan, Lee and Srinivasa (2013) show that a robot can move legibly, so people guess its goal early and can comprehend and anticipate its intent. Chen and colleagues (2018) map Endsley's three levels onto what an autonomous agent should reveal: its current state, its reasoning, and its projections, including how uncertain it is. Ren and colleagues (2023) give a language-model planner statistically calibrated uncertainty, so it asks a human for help when it doesn't know.

Learned robots make this harder. Their control policies are learned from data rather than programmed by hand: RT-2 (Brohan et al., 2023), for example, is trained on web and robot data together and turns camera images and language instructions straight into actions. Its "comprehension" comes from web-scale training, not hand-built rules, and in that respect it resembles a human operator. Its internals aren't readable by default, much as an EEG doesn't show what a pilot understands. So for humans and learned machines alike, SA has mostly been inferred from behavior.

The cycle has now started again. Laine and colleagues (2024) use situational awareness for "a model's knowledge of itself and its circumstances," and they measure it through behavioral tests, much as SAGAT measures SA through operators' answers.

But machines differ from humans in one way: they can be opened. Li and colleagues (2023) edited a game model's internal picture of the board, and its predicted legal moves changed to match. My new thesis is that SA has a part in the head and a part in the system, and both have mostly been inferred from what agents do and say. 
For learned machines, interpretability adds a second route: we can begin to test awareness by intervening on it, not just asking about it.`
      ],
      sources: [
        {
          citation: "Dragan, Anca D., Kenton C. T. Lee and Siddhartha S. Srinivasa. “Legibility and predictability of robot motion.” 2013 8th ACM/IEEE International Conference on Human-Robot Interaction (HRI) (2013): 301-308.",
          annotation: "",
        },
        {
          citation: "Ren, A.Z., et al. (2023). Robots That Ask For Help: Uncertainty Alignment for Large Language Model Planners. Proceedings of The 7th Conference on Robot Learning, in Proceedings of Machine Learning Research 229:661-682 Available from https://proceedings.mlr.press/v229/ren23a.html.",
          annotation: "",
        },
        {
          citation: "Brohan, A., et al. (2023). RT-2: Vision-language-action models transfer web knowledge to robotic control. In Proceedings of the 7th Conference on Robot Learning (PMLR 229). https://doi.org/10.48550/arXiv.2307.15818",
          annotation: "",
        },
        {
          citation: "Li, K., Hopkins, A. K., Bau, D., Viégas, F., Pfister, H., & Wattenberg, M. (2023). Emergent world representations: Exploring a sequence model trained on a synthetic task. In International Conference on Learning Representations. https://doi.org/10.48550/arXiv.2210.13382",
          annotation: "",
        },
        {
          citation: "Laine, R., et al. (2024). Me, myself, and AI: The Situational Awareness Dataset (SAD) for LLMs. In Advances in Neural Information Processing Systems 37 (Datasets and Benchmarks Track). https://doi.org/10.48550/arXiv.2407.04694",
          annotation: "",
        },
      ],
    },
  ],
};

export function sectionPath(slug) {
  return slug === 'introduction' ? '/following-a-concept' : `/following-a-concept/${slug}`;
}
