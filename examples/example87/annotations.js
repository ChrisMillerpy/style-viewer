// Example 87 - Oedipus the King (Short essay)
window.EXAMPLE_DATA = {
    id: 'example87',
    displayNumber: '87',
    
    justification: {
        grade: 2
    },
    
    feedback: [
        {
            title: "Coherent response to the topic",
            points: [
                { text: 'Strong keyword use', citeId: 1, type: 'green' },
                { text: 'Good success/failure coverage', citeId: 2, type: 'green' },
                { text: 'Balance "rationally" with "calmly"', citeId: 3, type: 'amber' },
                { text: 'State your stance in the intro', citeId: 4, type: 'amber' }
            ]
        },
        {
            title: "Understanding of the text",
            points: [
                { text: 'Good quote choice', citeId: 5, type: 'green' },
                { text: 'Name characters', citeId: 6, type: 'amber' },
                { text: 'Unpack quotes to show relevance', citeId: 7, type: 'amber' }
            ]
        },
        {
            title: "Fluent expression",
            points: [
                { text: 'Use clearer S-V-O structure', citeId: 8, type: 'amber' },
                { text: 'Break up run-on sentences', citeId: 9, type: 'amber' },
                { text: 'Fix spelling errors', citeId: 10, type: 'amber' }
            ]
        },
        {
            title: "Next Steps",
            content: `Overall, just writing more (even another full paragraph) would boost your mark. If you ran out of time, we can talk about time management. Otherwise, focus on really unpacking quotes to show how they answer the question.`
        }
    ],
    
    highlights: {
        // Citation 1: Good use of keywords (green)
        1: [
            { text: 'rationality', type: 'green', comment: 'Good - using keyword from the question ✓' },
            { text: 'irrational thinking', type: 'green', comment: 'Good keyword variant ✓' },
            { text: 'act calmly and rationally', type: 'green', comment: 'Both keywords together - excellent ✓' },
            { text: 'acts irrationally', type: 'green', comment: 'Good keyword use ✓' },
            { text: 'see things rationally', type: 'green', comment: 'Using question language ✓' }
        ],
        // Citation 2: Good coverage of success/failure (green)
        2: [
            { text: 'Oedipus acts irrationally when acting out of emotion placing a curse on whoever killed the king', type: 'green', comment: 'Good - showing an UNSUCCESSFUL attempt to be calm/rational ✓' },
            { text: 'Sophocles idolises the ability to act calmly and rationally in the peak of crisis', type: 'green', comment: 'Good - showing what SUCCESS looks like ✓' }
        ],
        // Citation 3: Balance keywords (amber)
        3: [
            { text: 'imbalance of ones rational', type: 'amber', comment: 'You use "rational" here but no "calmly" in this whole paragraph. Balance both keywords!' },
            { text: 'rational thinker when refusing to tell Oedipus', type: 'amber', comment: 'Another use of "rational" - but where is "calmly"? The question asks about BOTH.' }
        ],
        // Citation 4: State stance in intro (amber)
        4: [
            { text: 'Explores various concepts of balance in forms or rationality', type: 'amber', comment: 'State your stance! Try: "I mostly agree - Oedipus fails to see things calmly, but Tiresias succeeds, so attempts are not always unsuccessful."' }
        ],
        // Citation 5: Good quote choice (green)
        5: [
            { text: '"I solved the riddle no-one else could"', type: 'green', comment: 'Strong quote - directly shows Oedipus\'s hubris ✓' }
        ],
        // Citation 6: Name characters (amber)
        6: [
            { text: 'the blind prophet is seen as a rational thinker', type: 'amber', comment: 'Name the character! Write: "Tiresias, the blind prophet..."' }
        ],
        // Citation 7: Unpack quotes (amber)
        7: [
            { text: 'example of hubris because he places himself on a pettelstool', type: 'amber', comment: 'Unpack more! WHY does hubris stop him seeing things "calmly" or "rationally"? Connect to the question.' },
            { text: 'in hopes he will make an impact on Oedipuses inability to see things rationally', type: 'amber', comment: 'Good insight - but explain HOW Tiresias tries to help. What does this show about seeing things "calmly"?' }
        ],
        // Citation 8: S-V-O structure (amber)
        8: [
            { text: 'Oedipus the king a playwrite by Sophocles based in ancient greece', type: 'amber', comment: 'Missing verb! Try: "Oedipus the King is a play written by Sophocles, set in ancient Greece."' },
            { text: 'Oedipus a leader a man of hubris', type: 'amber', comment: 'Missing verb! Try: "Oedipus is a leader and a man of hubris."' },
            { text: 'In an attempt to free the people of Thebes from the curse.', type: 'amber', comment: 'Sentence fragment - this needs to connect to the previous sentence or have its own verb.' },
            { text: 'Further amplifying his hubris.', type: 'amber', comment: 'Fragment! Connect to previous: "...as king of Thebes, further amplifying his hubris."' }
        ],
        // Citation 9: Run-on sentences (amber)
        9: [
            { text: 'It is seen as irrational because he desnt seek to find information about the killer before letting his hubris take over and wanting to be he hero once again and ironically his irrational thinking leads to the curse being placed on himself', type: 'amber', comment: 'Too long! Break up: "This is irrational because he doesn\'t seek information. His hubris takes over. Ironically, this leads to the curse falling on himself."' },
            { text: 'the blind prophet is seen as a rational thinker when refusing to tell Oedipus about who the killer is in hopes he will make an impact on Oedipuses inability to see things rationally and acting out of support for the people not just himself', type: 'amber', comment: 'Run-on! Try: "The blind prophet refuses to reveal the killer. He hopes to help Oedipus see things rationally, acting for the people, not just himself."' }
        ],
        // Citation 10: Spelling (amber)
        10: [
            { text: 'playwrite', type: 'amber', comment: 'Spelling: playwright*' },
            { text: 'pettelstool', type: 'amber', comment: 'Spelling: pedestal*' },
            { text: 'deministes', type: 'amber', comment: 'Spelling: demonstrates*' },
            { text: 'desnt', type: 'amber', comment: "Spelling: doesn't*" },
            { text: 'ancient greece', type: 'amber', comment: 'Capitalize: ancient Greece*' },
            { text: 'Oedipuses', type: 'amber', comment: "Possessive: Oedipus's* or Oedipus'*" }
        ]
    }
};

