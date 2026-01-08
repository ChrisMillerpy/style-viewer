// Example SAC - Oedipus the King (SAC format with 5 criteria)
window.EXAMPLE_DATA = {
    id: 'SAC',
    displayNumber: 'SAC',
    format: 'sac',
    
    justification: {
        grade: 14,
        maxGrade: 40
    },
    
    feedback: [
        {
            title: "Ideas & Context",
            band: "Low",
            helpText: "Do you understand the characters, relationships, plot, themes, and the historical/cultural context of the text?",
            keySkills: "Explore and analyse the dynamics of a text including characters' motivations, the tensions in relationships, the function of settings, the complexities of plot and the role of point of view; the ideas, concerns and conflicts in a text; the historical context, and the social and cultural values in a text.",
            bandDescriptions: {
                "Very Low": "Refers to characters and concerns in the text.",
                "Low": "Describes characters and concerns in the text.",
                "Medium": "Engages with ideas and/or values presented in the text, including discussion of character, setting and other aspects of the text.",
                "High": "Explains interconnected ideas and values presented in the text, including discussion of character, setting and other aspects of the text.",
                "Very High": "Examines critically the ideas, concerns and values, including discussion of character, setting and other aspects of the text."
            },
            points: [
                { text: 'Name characters explicitly', citeId: 6, type: 'red' },
                { text: 'Unpack quotes more deeply', citeId: 7, type: 'yellow' }
            ]
        },
        {
            title: "Language Analysis",
            band: "Very Low",
            helpText: "Can you explain HOW the author uses language features, vocabulary, and structure to create meaning?",
            keySkills: "Explore and analyse the impact of the vocabulary, text structures and language features on a text and how these elements shape meaning.",
            bandDescriptions: {
                "Very Low": "Refers to the text type or form and/or refers to vocabulary/features used in the text.",
                "Low": "Describes aspects of the text type or form and vocabulary or features in relation to ideas, characters or concerns.",
                "Medium": "Engages with relevant text structures, language features and vocabulary, in relation to the topic, to discuss ideas and/or concerns.",
                "High": "Explains the relevant text structures, language features and vocabulary choices to convey ideas and concerns in the text.",
                "Very High": "Examines critically relevant text structures, language features and vocabulary choices that convey complex and nuanced ideas."
            },
            points: [
                { text: 'Analyse Sophocles\' techniques', citeId: 11, type: 'red' }
            ]
        },
        {
            title: "Response to Topic",
            band: "Medium",
            helpText: "Does your essay actually answer the question? Do you stay on topic throughout?",
            keySkills: "Plan, construct and edit analytical writing that responds explicitly to set topics.",
            bandDescriptions: {
                "Very Low": "Recounts key moments in the narrative that have a connection with the topic.",
                "Low": "Provides a general discussion of the text with some reference to the topic.",
                "Medium": "Engages with the text in consideration of a topic.",
                "High": "Explains the connections between the ideas and/or values of the text presented in response to the topic.",
                "Very High": "Examines critically and clarifies the connections between the ideas and values of the text in response to a topic."
            },
            points: [
                { text: 'Strong keyword use', citeId: 1, type: 'green' },
                { text: 'Covers success/failure', citeId: 2, type: 'green' },
                { text: 'Balance both keywords', citeId: 3, type: 'red' },
                { text: 'State stance in intro', citeId: 4, type: 'red' }
            ]
        },
        {
            title: "Use of Evidence",
            band: "Low",
            helpText: "Do you use quotes effectively? Are they embedded well and relevant to your argument?",
            keySkills: "Plan, construct and edit analytical writing that uses key evidence from a text to support ideas and analysis.",
            bandDescriptions: {
                "Very Low": "Refers to key moments from the text.",
                "Low": "Provides textual evidence in each paragraph.",
                "Medium": "Embeds selected textual evidence that relates to an appropriate exploration of the topic.",
                "High": "Incorporates relevant textual evidence to explain how the author has conveyed ideas in the text presented in response to the topic.",
                "Very High": "Integrates relevant textual evidence with precision and control to examine critically the ways in which ideas are presented in the text."
            },
            points: [
                { text: 'Quote choice & embedding', citeId: 13, type: 'yellow' },
                { text: 'Add more quotes throughout', citeId: 12, type: 'red' }
            ]
        },
        {
            title: "Structure & Expression",
            band: "Low",
            helpText: "Is your writing clear, well-structured, and free of errors? Do your sentences flow logically?",
            keySkills: "Plan, construct and edit writing with accurate spelling, punctuation and syntax; cohesive and effective sentence and paragraph structures.",
            bandDescriptions: {
                "Very Low": "Writes with spelling, punctuation and syntax errors that impede communication of ideas.",
                "Low": "Writes with some control of spelling, punctuation and syntax.",
                "Medium": "Writes with reasonable control of spelling, punctuation and syntax; uses sentence and paragraph structures.",
                "High": "Writes with some fluency, using cohesive and accurate sentence and paragraph structures.",
                "Very High": "Writes with fluency, using effective and cohesive sentence and paragraph structures."
            },
            points: [
                { text: 'Use clearer S-V-O structure', citeId: 8, type: 'red' },
                { text: 'Break up run-on sentences', citeId: 9, type: 'red' },
                { text: 'Fix spelling errors', citeId: 10, type: 'red' }
            ]
        },
        {
            title: "Next Steps",
            content: `Your biggest opportunity is Language Analysis - you discuss WHAT happens but not HOW Sophocles creates meaning. Try analysing techniques like dramatic irony (we know Oedipus is the killer before he does) and imagery (blindness/sight). Also, write more! Even one more paragraph would help.`
        }
    ],
    
    highlights: {
        // Citation 1: Good use of keywords (green) - PURELY GOOD
        1: [
            { text: 'rationality', type: 'green', comment: 'Good - using keyword from the question ✓' },
            { text: 'irrational thinking', type: 'green', comment: 'Good keyword variant ✓' },
            { text: 'act calmly and rationally', type: 'green', comment: 'Both keywords together - excellent ✓' },
            { text: 'acts irrationally', type: 'green', comment: 'Good keyword use ✓' },
            { text: 'see things rationally', type: 'green', comment: 'Using question language ✓' }
        ],
        // Citation 2: Good coverage of success/failure (green) - PURELY GOOD
        2: [
            { text: 'Oedipus acts irrationally when acting out of emotion placing a curse on whoever killed the king', type: 'green', comment: 'Good - showing an UNSUCCESSFUL attempt to be calm/rational ✓' },
            { text: 'Sophocles idolises the ability to act calmly and rationally in the peak of crisis', type: 'green', comment: 'Good - showing what SUCCESS looks like ✓' }
        ],
        // Citation 3: Balance keywords (red) - PURELY BAD
        3: [
            { text: 'imbalance of ones rational', type: 'red', comment: 'You use "rational" here but no "calmly" in this whole paragraph. Balance both keywords!' },
            { text: 'rational thinker when refusing to tell Oedipus', type: 'red', comment: 'Another use of "rational" - but where is "calmly"? The question asks about BOTH.' }
        ],
        // Citation 4: State stance in intro (red) - PURELY BAD
        4: [
            { text: 'Explores various concepts of balance in forms or rationality', type: 'red', comment: 'State your stance! Try: "I mostly agree - Oedipus fails to see things calmly, but Tiresias succeeds, so attempts are not always unsuccessful."' }
        ],
        // Citation 5: Good quote choice (green) - PURELY GOOD
        5: [
            { text: '"I solved the riddle no-one else could"', type: 'green', comment: 'Strong quote - directly shows Oedipus\'s hubris ✓' }
        ],
        // Citation 6: Name characters (red) - PURELY BAD
        6: [
            { text: 'the blind prophet is seen as a rational thinker', type: 'red', comment: 'Name the character! Write: "Tiresias, the blind prophet..."' }
        ],
        // Citation 7: Unpack quotes (COMPOSITE - green + red)
        7: [
            { text: 'example of hubris', type: 'green', comment: 'Good - you identify hubris as the key trait ✓' },
            { text: 'because he places himself on a pettelstool', type: 'red', comment: 'But unpack more! WHY does hubris stop him seeing things "calmly" or "rationally"? Connect to the question.' },
            { text: 'in hopes he will make an impact on Oedipuses inability to see things rationally', type: 'green', comment: 'Good insight - you show Tiresias\'s purpose ✓' },
            { text: 'and acting out of support for the people not just himself', type: 'red', comment: 'But explain HOW this connects to seeing things "calmly". What does selflessness have to do with rationality?' }
        ],
        // Citation 8: S-V-O structure (red) - PURELY BAD
        8: [
            { text: 'Oedipus the king a playwrite by Sophocles based in ancient greece', type: 'red', comment: 'Missing verb! Try: "Oedipus the King is a play written by Sophocles, set in ancient Greece."' },
            { text: 'Oedipus a leader a man of hubris', type: 'red', comment: 'Missing verb! Try: "Oedipus is a leader and a man of hubris."' },
            { text: 'In an attempt to free the people of Thebes from the curse.', type: 'red', comment: 'Sentence fragment - this needs to connect to the previous sentence or have its own verb.' },
            { text: 'Further amplifying his hubris.', type: 'red', comment: 'Fragment! Connect to previous: "...as king of Thebes, further amplifying his hubris."' }
        ],
        // Citation 9: Run-on sentences (red) - PURELY BAD
        9: [
            { text: 'It is seen as irrational because he desnt seek to find information about the killer before letting his hubris take over and wanting to be he hero once again and ironically his irrational thinking leads to the curse being placed on himself', type: 'red', comment: 'Too long! Break up: "This is irrational because he doesn\'t seek information. His hubris takes over. Ironically, this leads to the curse falling on himself."' },
            { text: 'the blind prophet is seen as a rational thinker when refusing to tell Oedipus about who the killer is in hopes he will make an impact on Oedipuses inability to see things rationally and acting out of support for the people not just himself', type: 'red', comment: 'Run-on! Try: "The blind prophet refuses to reveal the killer. He hopes to help Oedipus see things rationally, acting for the people, not just himself."' }
        ],
        // Citation 10: Spelling (red) - PURELY BAD
        10: [
            { text: 'playwrite', type: 'red', comment: 'Spelling: playwright*' },
            { text: 'pettelstool', type: 'red', comment: 'Spelling: pedestal*' },
            { text: 'deministes', type: 'red', comment: 'Spelling: demonstrates*' },
            { text: 'desnt', type: 'red', comment: "Spelling: doesn't*" },
            { text: 'ancient greece', type: 'red', comment: 'Capitalize: ancient Greece*' },
            { text: 'Oedipuses', type: 'red', comment: "Possessive: Oedipus's* or Oedipus'*" }
        ],
        // Citation 11: Language Analysis (red) - PURELY BAD
        11: [
            { text: 'placing a curse on whoever killed the king', type: 'red', comment: 'DRAMATIC IRONY here - the audience knows Oedipus IS the killer! Analyse HOW Sophocles uses this to create tension.' },
            { text: 'the blind prophet', type: 'red', comment: 'IMAGERY opportunity! Tiresias is blind but "sees" truth; Oedipus has sight but is metaphorically blind. Name and analyse this technique.' }
        ],
        // Citation 12: Need more quotes (red) - PURELY BAD
        12: [
            { text: 'imbalance of ones rational will lead to ones downfall', type: 'red', comment: 'Add a quote here! Try: "I will fight for him as if he were my father" - showing Oedipus\'s tragic commitment.' },
            { text: 'the blind prophet is seen as a rational thinker when refusing to tell Oedipus', type: 'red', comment: 'Add Tiresias\'s words! Try: "I say you are the murderer you seek" - powerful evidence for your argument.' }
        ],
        // Citation 13: Quote choice & embedding (COMPOSITE - green + red)
        13: [
            { text: '"I solved the riddle no-one else could"', type: 'green', comment: 'Strong quote choice - directly shows Oedipus\'s hubris ✓' },
            { text: 'Oedipus a leader a man of hubris', type: 'red', comment: 'But set up the quote better! Try: "Oedipus demonstrates his hubris when he boasts..."' },
            { text: 'example of hubris because he places himself on a pettelstool to those who were unable to solve the riddle', type: 'red', comment: 'Good that you explain the quote, but connect it to "calmly/rationally" - how does this pride prevent clear thinking?' }
        ]
    }
};
