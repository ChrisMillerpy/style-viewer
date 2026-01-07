// Example 06 - Oedipus the King (Leadership focus)
window.EXAMPLE_DATA = {
    id: 'example06',
    displayNumber: '6',
    
    justification: {
        grade: 6,
        text: '<b>Frequent evidence</b> but <b>leadership focus overshadows</b> the question. <b>Repetitive</b> and <b>one-sided</b>.',
        highlights: {}
    },
    
    feedback: [
        {
            title: "Coherent response to the topic",
            content: ` - <span class="citation-text-green">Good to weave in leadership as thematic flavour</span>, <span class="citation-text-amber">but your focus on leadership seems to overshadow the question's keywords - topic sentences don't clearly link to "calmly" or "rationally"</span> <cite data-cite="1" data-type="green"></cite><cite data-cite="1" data-type="amber"></cite>
 - <cite data-cite="2" data-type="amber">"Do you agree?" requires you to state a clear stance and show it's not black-and-white - all your paragraphs argue "unsuccessful" without exploring nuance or stating how much you agree</cite>
 - <cite data-cite="3" data-type="amber">You seem to confuse "seeing calmly/rationally" with "seeing truth" </cite>`
        },
        {
            title: "Understanding of the text",
            content: ` - <span class="citation-text-green">Great evidence weaving with multiple quotes per paragraph</span>, <span class="citation-text-amber">but need to unpack quotes more explicitly in terms of "calmly" and "rationally"</span> <cite data-cite="4" data-type="green"></cite><cite data-cite="4" data-type="amber"></cite>
 - <span class="citation-text-green">Good use of character interactions (Tiresias, Creon, Jocasta)</span>, <span class="citation-text-amber">but consider using a character like Tiresias to show a SUCCESSFUL attempt at seeing things calmly</span> <cite data-cite="5" data-type="green"></cite><cite data-cite="5" data-type="amber"></cite>`
        },
        {
            title: "Fluent expression",
            content: ` - <span class="citation-text-green">Generally clear expression</span>, <span class="citation-text-amber">but watch for some spelling errors</span> <cite data-cite="6" data-type="green"></cite><cite data-cite="6" data-type="amber"></cite>`
        },
        {
            title: "Next Steps",
            content: `For "Do you agree?" questions, state a clear stance (how much do you agree?) and show it's not black-and-white. An easy way: use a "yes, no, maybe" paragraph structure (BP1: Oedipus is unsuccessful, BP2: Tiresias is successful, BP3: depends on the situation), state your stance in the intro, then resolve how much you agree in the conclusion. Which characters do you think show successful attempts at seeing things calmly and rationally?`
        }
    ],
    
    highlights: {
        1: [
            { text: 'leadership is consumed by excessive pride', type: 'green', comment: 'Good thematic flavour' },
            { text: 'when leadership is consumed by excessive pride and control leaders fail to see the actions they need to take', type: 'amber', comment: 'Unclear link to "calmly" or "rationally" - makes the whole paragraph feel focused on leadership but not the question' },
            { text: 'When Oedipus is challenged for his leadership, he acts aggressively', type: 'green', comment: 'Good thematic flavour' },
            { text: 'Sophocles expands upon that when leaders act to calmly they are unable to make correct decisions', type: 'amber', comment: 'Topic sentence about leadership and decision-making - where\'s the clear link to "calmly and rationally"?' },
            { text: 'his poor leadership and selfish desires', type: 'green', comment: 'Good thematic flavour' },
            { text: 'Sophocles persues that self-desires demonstrate the inability to act calmly leads to destruction and death', type: 'amber', comment: 'Topic sentence about self-desires and destruction - needs clearer link to "calmly and rationally"' }
        ],
        2: [
            { text: 'Oedipus\' downfall highlights his lack of rationality as he fails to see things calmly.', type: 'amber', comment: 'Paragraph 1: unsuccessful' },
            { text: 'Sophocles expands upon that when leaders act to calmly they are unable to make correct decisions.', type: 'amber', comment: 'Paragraph 2: unsuccessful' },
            { text: 'Sophocles persues that self-desires demonstrate the inability to act calmly leads to destruction and death.', type: 'amber', comment: 'Paragraph 3: unsuccessful - no nuance shown' }
        ],
        3: [
            { text: 'seek the truth', type: 'amber', comment: 'Not "calmly and rationally"' },
            { text: 'see the truth', type: 'amber', comment: 'The question is about HOW they see, not WHAT they see' },
            { text: 'bringing everything to light', type: 'amber', comment: 'Focus on the manner of seeing, not the content' },
            { text: 'willingness to seek the truth', type: 'amber', comment: 'Tie this to being calm/rational or not' }
        ],
        4: [
            { text: '"I\'m ready to help, I\'ll do anything,"', type: 'green', comment: 'Good quote' },
            { text: '"don\'t harvest it, don\'t nurse it in your soil, root it out!"', type: 'green', comment: 'Good quote from Creon' },
            { text: '"as the same violent hand may murder me,"', type: 'amber', comment: 'How does this relate to calmly/rationally?' },
            { text: '"I must bring what is dark to light"', type: 'amber', comment: 'About truth, but how is this calm or irrational?' },
            { text: '"you bear your burdens, I\'ll burden mine,"', type: 'green', comment: 'Tiresias - could use this for successful attempt!' },
            { text: '"It\'s all chance, chance rules our lives,"', type: 'green', comment: 'Jocasta - another character for counterargument' }
        ],
        5: [
            { text: 'dismissing all warnings from Tiresias', type: 'green', comment: 'Good interaction' },
            { text: 'Tiresias acts rationally stating to Oedipus', type: 'green', comment: 'Perfect - Tiresias as successful example! You could dive into this with a whole paragraph' },
            { text: 'warned by Jocasta', type: 'amber', comment: 'Could develop Jocasta as another example of calm/rational' }
        ],
        6: [
            { text: 'seffish', type: 'amber', comment: '*selfish' },
            { text: 'persisience', type: 'amber', comment: '*persistent' },
            { text: 'unsucessful', type: 'amber', comment: '*unsuccessful' },
            { text: 'laching', type: 'amber', comment: '*lacking' }
        ]
    }
};

