// Example 67 - Medea (Women's expectations)
window.EXAMPLE_DATA = {
    id: 'example67',
    displayNumber: '67',
    
    justification: {
        grade: 6,
        text: '<b>Directly addresses</b> <cite data-cite="1" data-type="green"></cite> the task with <b>clear structure</b> <cite data-cite="2" data-type="green"></cite> and relevant evidence. Claims are often <b>general</b> <cite data-cite="3" data-type="amber"></cite> and <b>not analysed deeply enough</b>. <cite data-cite="4" data-type="amber"></cite>',
        highlights: {
            1: [{ text: 'Euripides utilises the concept of revenge to criticize the predispositions of women', type: 'green', comment: 'Directly addresses task' }],
            2: [{ text: 'It is through themes of revenge, Justice and Gender', type: 'green', comment: 'Clear structure outlined' }],
            3: [{ text: 'Euripides aims to Provoke reflection upon the audience', type: 'amber', comment: 'General claim - needs more specific analysis' }],
            4: [{ text: 'Euripides uses Medea\'s grief in order to spark emotions of empathy', type: 'amber', comment: 'Not analysed deeply - HOW does this work?' }]
        }
    },
    
    feedback: [
        {
            title: "Coherent response to the topic",
            content: ` - <span class="citation-text-green">Good understanding of the "How does" command term - you're showing HOW Euripides uses themes</span>, <span class="citation-text-amber">but "How" questions need both themes AND techniques - try including analysis of dramatic structure, characterisation, or stage craft</span> <cite data-cite="1" data-type="green"></cite><cite data-cite="1" data-type="amber"></cite>
 - <cite data-cite="2" data-type="amber">Third paragraph is underdeveloped compared to others - needs more evidence and explanation</cite>`
        },
        {
            title: "Understanding of the text",
            content: ` - <span class="citation-text-green">Strong knowledge of text and context</span>, <span class="citation-text-amber">but aim for two distinct pieces of evidence per paragraph from different characters</span> <cite data-cite="3" data-type="green"></cite><cite data-cite="3" data-type="amber"></cite>
 - <span class="citation-text-green">Excellent framing through authorial intent ("Euripides aims to...")</span>, <span class="citation-text-amber">but when two quotes make the same point, that counts as one piece of evidence - try pulling from different characters</span> <cite data-cite="4" data-type="green"></cite><cite data-cite="4" data-type="amber"></cite>`
        },
        {
            title: "Fluent expression",
            content: ` - <span class="citation-text-green">Generally clear topic sentences for each paragraph</span>, <span class="citation-text-amber">but avoid starting with definitions - lead with your argument</span> <cite data-cite="5" data-type="green"></cite><cite data-cite="5" data-type="amber"></cite>
 - <cite data-cite="6" data-type="amber">Fix some spelling errors throughout</cite>`
        },
        {
            title: "Next Steps",
            content: `For your next essay, try dedicating one body paragraph to technique analysis (e.g. how does Euripides use the Chorus to challenge expectations?). Also, flesh out that third paragraph - what other quotes about gender could you include? Can you pull evidence from a character OTHER than Medea to show different perspectives on women's roles?`
        }
    ],
    
    highlights: {
        1: [
            { text: 'Euripides utilises the concept of revenge to criticize the predispositions of women', type: 'green', comment: '"How" - using theme of revenge' },
            { text: 'Euripides uses the theme of injustice to provide clarity', type: 'green', comment: '"How" - using theme of injustice' },
            { text: 'Euripides utilises the theme of gender', type: 'green', comment: '"How" - using theme of gender' },
            { text: 'Euripides utilises the concept of revenge', type: 'amber', comment: 'All themes - where\'s your technique analysis? (e.g. dramatic irony, chorus function, stage craft)' },
            { text: 'Euripides uses the theme of injustice', type: 'amber', comment: 'Another theme' },
            { text: 'Euripides utilises the theme of gender', type: 'amber', comment: 'Theme again - try technique for one paragraph' }
        ],
        2: [
            { text: 'Additionally, Euripides utilises the theme of gender to highlight the importance for women despite their expected roles. After discovering Jason\'s affair, Medea states that women are the "most miserable creatures" due to their lack of a freedom during the Ancient Greek period. Euripides uses Medea\'s grief in order to spark emotions of empathy and understanding across the audience, and to highlight the negative effects that are a result of the expectations of women in society.', type: 'amber', comment: 'Shortest paragraph - needs at least one more piece of evidence and more explanation' }
        ],
        3: [
            { text: 'During this time period, societal expectations included inequalities that were favourable to males', type: 'green', comment: 'Good context' },
            { text: 'women were Pecieved as being physically incapable', type: 'green', comment: 'Good context' },
            { text: 'Medea, whilst Seeking revenge on her husband States that a "wronged woman" is capable of becoming "the most savage creatuve."', type: 'amber', comment: 'Two quotes making same point = one piece of evidence. Try: a quote from Jason showing HIS expectations of women' }
        ],
        4: [
            { text: 'Euripides aims to Provoke reflection upon the audience', type: 'green', comment: 'Excellent authorial intent framing' },
            { text: 'Euripides uses Medea\'s grief in order to spark emotions of empathy', type: 'green', comment: 'Good - showing intent' },
            { text: 'In response to Jason trying to justify his disloyalty towards Medea, the chorus responds to Jason, rebuking that he has "acted wrongly" and is "mistreating" his wife.', type: 'amber', comment: 'Good to include chorus - but these quotes reinforce the same point. Second piece of evidence should add something new' }
        ],
        5: [
            { text: 'Euripides utilises the concept of revenge to criticize the predispositions of women in ancient Greek society by presenting Medea as being equally capable', type: 'green', comment: 'Good topic sentence - states theme and stance' },
            { text: 'Justice refers to the event of achieving an outcome that is morally right.', type: 'amber', comment: 'This is a definition, not your argument. Try: "Euripides uses injustice to expose the hypocrisy of gendered moral standards"' }
        ],
        6: [
            { text: 'creatuve', type: 'amber', comment: '*creature' },
            { text: 'Pecieved', type: 'amber', comment: '*Perceived' },
            { text: 'unwaivering', type: 'amber', comment: '*unwavering' }
        ]
    }
};

