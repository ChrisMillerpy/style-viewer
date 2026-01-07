// Example 87 - Oedipus the King (Short essay)
window.EXAMPLE_DATA = {
    id: 'example87',
    displayNumber: '87',
    
    justification: {
        grade: 2,
        text: '<b>Some relevant understanding</b> <cite data-cite="1" data-type="green"></cite> of the text and prompt. <b>Too brief</b> <cite data-cite="2" data-type="amber"></cite> and <b>unclear</b> <cite data-cite="3" data-type="amber"></cite> to sustain an argument.',
        highlights: {
            1: [{ text: 'rationality', type: 'green', comment: 'Relevant keyword' }],
            2: [{ text: 'Sophocles idolises the ability to act calmly and rationally in the peak of crisis.', type: 'amber', comment: 'Essay is incomplete - too brief' }],
            3: [{ text: 'Oedipus the king a playwrite by Sophocles based in ancient greece.', type: 'amber', comment: 'Unclear expression' }]
        }
    },
    
    feedback: [
        {
            title: "Coherent response to the topic",
            content: `<span class="citation-text-green">Strong keyword use</span> <cite data-cite="1" data-type="green"></cite> <span class="citation-text-green">&</span> <span class="citation-text-green">good coverage of success/failure</span> <cite data-cite="3" data-type="green"></cite><span class="citation-text-amber">, but balance "rationally" with "calmly"</span> <cite data-cite="2" data-type="amber"></cite> <span class="citation-text-amber">and state your stance in the intro</span> <cite data-cite="4" data-type="amber"></cite><span class="citation-text-amber">.</span>`
        },
        {
            title: "Understanding of the text",
            content: `<span class="citation-text-green">Good quote choice</span> <cite data-cite="6" data-type="green"></cite><span class="citation-text-amber">, but name characters</span> <cite data-cite="5" data-type="amber"></cite> <span class="citation-text-amber">and unpack quotes to show relevance</span> <cite data-cite="7" data-type="amber"></cite><span class="citation-text-amber">.</span>`
        },
        {
            title: "Fluent expression",
            content: `<span class="citation-text-amber">Use clearer S-V-O structure</span> <cite data-cite="8" data-type="amber"></cite><span class="citation-text-amber">, break up run-ons</span> <cite data-cite="9" data-type="amber"></cite><span class="citation-text-amber">, and fix spelling</span> <cite data-cite="10" data-type="amber"></cite><span class="citation-text-amber">.</span>`
        },
        {
            title: "Next Steps",
            content: `Overall, just writing more (even another full paragraph) would boost your mark. If you ran out of time, we can talk about time management. Otherwise, focus on really unpacking quotes to show how they answer the question.`
        }
    ],
    
    highlights: {
        // Citation 1: Good use of keywords (green)
        // Strategy: Use ENDING portions of phrases so they don't overlap with citations 3, 5, 9
        1: [
            { text: 'forms or rationality', type: 'green', comment: 'Good keyword from the question ✓' },
            { text: 'irrational thinking leads to the curse', type: 'green', comment: 'Good keyword variant ✓' },
            { text: 'act calmly and rationally in the peak of crisis', type: 'green', comment: 'Both keywords together - perfect ✓' },
            { text: 'see things rationally and acting out of support', type: 'green', comment: 'Using keyword again ✓' }
        ],
        // Citation 2: Focused more on "rationally" than "calmly" (amber)
        // Strategy: Use the START of paragraph 2 which doesn't overlap with citation 8
        2: [
            { text: 'Sophocles deministes the imbalance of ones rational will lead to ones downfall', type: 'amber', comment: 'Paragraph 2 focuses entirely on "rational/irrational" but never mentions "calmly" - balance both keywords' },
            { text: 'Explores various concepts of balance in forms or rationality', type: 'amber', comment: 'Intro also only mentions "rationality" not "calmly"' }
        ],
        // Citation 3: Good to bring up unsuccessful and successful attempts (green)
        // Strategy: Use LONGER phrases that include context to differentiate from citation 1
        3: [
            { text: 'Oedipus acts irrationally when acting out of emotion placing a curse on whoever killed the king', type: 'green', comment: 'Good - showing an UNSUCCESSFUL attempt to be calm/rational ✓' },
            { text: 'the blind prophet is seen as a rational thinker when refusing to tell Oedipus about who the killer is', type: 'green', comment: 'Good - showing a SUCCESSFUL attempt to be calm/rational ✓' }
        ],
        // Citation 4: Need to state clear stance for "Do you agree?" (amber)
        4: [
            { text: 'Explores various concepts of balance in forms or rationality.', type: 'amber', comment: 'For a "Do you agree?" question, state your stance clearly here. Try: "I mostly agree - Sophocles shows Oedipus fails to see things calmly, while characters like Tiresias succeed."' }
        ],
        // Citation 5: Always name characters (amber)
        // Strategy: Use a DIFFERENT portion - the end of the sentence about the prophet
        5: [
            { text: 'in hopes he will make an impact on Oedipuses inability', type: 'amber', comment: 'Name the character: "Tiresias hopes to make an impact on Oedipus\'s inability..."' }
        ],
        // Citation 6: Good quote choice (green)
        6: [
            { text: '"I solved the riddle no-one else could"', type: 'green', comment: 'Good quote choice - relevant and well-selected ✓' }
        ],
        // Citation 7: Need to unpack quote with relevance (amber)
        // Strategy: Use the section AFTER the quote
        7: [
            { text: 'example of hubris because he places himself on a pettelstool to those who were unable to solve the riddle. Oedipus solving the riddle gets him promoted as king of Thebes. Further amplifying his hubris.', type: 'amber', comment: 'You need to unpack this quote - explain WHY it shows he can\'t see things "calmly" or "rationally". Tie it directly back to the question.' }
        ],
        // Citation 8: Sentences hard to understand - S-V-O issues (amber)
        // Strategy: First sentence + a DIFFERENT phrase from paragraph 2
        8: [
            { text: 'Oedipus the king a playwrite by Sophocles based in ancient greece.', type: 'amber', comment: 'Missing verb - hard to understand. Try: "Oedipus the King was written by Sophocles and is set in ancient Greece."' },
            { text: 'Oedipus a leader a man of hubris', type: 'amber', comment: 'Missing verb. Try: "Oedipus is a leader and a man of hubris."' },
            { text: 'In an attempt to free the people of Thebes from the curse.', type: 'amber', comment: 'Incomplete sentence fragment. Connect to the previous sentence or add a subject/verb.' }
        ],
        // Citation 9: Break up long run-on sentences (amber)
        // Strategy: Two different long sentences, use unique portions
        9: [
            { text: 'It is seen as irrational because he desnt seek to find information about the killer before letting his hubris take over and wanting to be he hero once again and ironically his irrational thinking leads to the curse being placed on himself.', type: 'amber', comment: 'Very long run-on sentence. Break it up: "This is irrational because he doesn\'t seek information first. His hubris takes over. Ironically, his irrational thinking leads to the curse being placed on himself."' },
            { text: 'the blind prophet is seen as a rational thinker when refusing to tell Oedipus about who the killer is in hopes he will make an impact on Oedipuses inability to see things rationally and acting out of support for the people not just himself', type: 'amber', comment: 'Another long run-on. Try: "The blind prophet is a rational thinker. He refuses to tell Oedipus who the killer is, hoping to impact Oedipus\'s inability to see rationally."' }
        ],
        // Citation 10: Fix spelling errors (amber)
        10: [
            { text: 'playwrite', type: 'amber', comment: 'Spelling: *playwright' },
            { text: 'pettelstool', type: 'amber', comment: 'Spelling: *pedestal' },
            { text: 'deministes', type: 'amber', comment: 'Spelling: *demonstrates' },
            { text: 'desnt', type: 'amber', comment: "Spelling: *doesn't" }
        ]
    }
};

