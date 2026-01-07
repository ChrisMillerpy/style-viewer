// Data structure for examples and feedback
const EXAMPLES_DATA = {
    // ORIGINAL example1 (87) - citations grouped at end of each line
    example1: {
        question: "'Not if you see things calmly, rationally, as I do.' In Oedipus the King, attempts to see things calmly and rationally are unsuccessful. Do you agree?",
        text: `Oedipus the king a playwrite by Sophocles based in ancient greece. Explores various concepts of balance in forms or rationality.

Sophocles deministes the imbalance of ones rational will lead to ones downfall. Oedipus a leader a man of hubris "I solved the riddle no-one else could" example of hubris because he places himself on a pettelstool to those who were unable to solve the riddle. Oedipus solving the riddle gets him promoted as king of Thebes. Further amplifying his hubris. Oedipus acts irrationally when acting out of emotion placing a curse on whoever killed the king. In an attempt to free the people of Thebes from the curse. It is seen as irrational because he desnt seek to find information about the killer before letting his hubris take over and wanting to be he hero once again and ironically his irrational thinking leads to the curse being placed on himself.

Sophocles idolises the ability to act calmly and rationally in the peak of crisis. the blind prophet is seen as a rational thinker when refusing to tell Oedipus about who the killer is in hopes he will make an impact on Oedipuses inability to see things rationally and acting out of support for the people not just himself`,
        
        styleA: {
            feedback: [
                {
                    title: "What's working",
                    content: `You've made a solid start here – <cite data-cite="1" data-type="green">you're focusing on the key terms "calmly and rationally"</cite>, then <cite data-cite="2" data-type="green">analyzing Oedipus as unsuccessful and Tiresias as successful (both sides required for "Do you agree?")</cite>, and <cite data-cite="3" data-type="green">working in a quote</cite>.`
                },
                {
                    title: "Prepare more quotes",
                    subtitle: "To improve",
                    content: `It's great that you've included a quote, but you could have found some more relevant quotes to the question. <cite data-cite="4" data-type="amber">Look for places where quotes would strengthen your argument</cite>. Also, if you're pressed for time, including more relevant quotes can be a quick way to understand the text and boost your mark. Try building up a bank of quotes from the text which you can use for different purposes in the exam.`
                },
                {
                    title: null,
                    subtitle: null,
                    content: `But just writing more (even another paragraph) could boost you 1-2 marks. Did you run out of time?`
                }
            ],
            highlights: {
                1: [
                    { text: 'rationality', type: 'green', comment: null },
                    { text: 'acts irrationally', type: 'green', comment: null },
                    { text: 'irrational', type: 'green', comment: null },
                    { text: 'act calmly and rationally', type: 'green', comment: null },
                    { text: 'rational thinker', type: 'green', comment: null },
                    { text: 'rationally', type: 'green', comment: null }
                ],
                2: [
                    { text: 'Oedipus acts irrationally when acting out of emotion', type: 'green', comment: null },
                    { text: 'the blind prophet is seen as a rational thinker', type: 'green', comment: null }
                ],
                3: [
                    { text: '"I solved the riddle no-one else could"', type: 'green', comment: null }
                ],
                4: [
                    { text: 'It is seen as irrational because he desnt seek to find information about the killer before letting his hubris take over and wanting to be he hero once again and ironically his irrational thinking leads to the curse being placed on himself.', type: 'amber', comment: 'Good place to include a quote' },
                    { text: 'the blind prophet is seen as a rational thinker when refusing to tell Oedipus about who the killer is in hopes he will make an impact on Oedipuses inability to see things rationally and acting out of support for the people not just himself', type: 'amber', comment: 'Could also use a quote' }
                ]
            }
        },
        
        styleB: {
            justification: {
                grade: 2,
                text: '<b>Some relevant understanding</b> <cite data-cite="1" data-type="green"></cite> of the text and prompt. <b>Too brief</b> <cite data-cite="2" data-type="amber"></cite> and <b>unclear</b> <cite data-cite="3" data-type="amber"></cite> to sustain an argument.',
                reasoning: 'Essay shows basic awareness of relevant concepts but is too short and lacks clarity to demonstrate proper understanding or develop an argument.',
                highlights: {
                    1: [{ text: 'rationality', type: 'green', comment: 'Relevant keyword' }],
                    2: [{ text: 'Sophocles idolises the ability to act calmly and rationally in the peak of crisis.', type: 'amber', comment: 'Essay is incomplete - too brief' }],
                    3: [{ text: 'Oedipus the king a playwrite by Sophocles based in ancient greece.', type: 'amber', comment: 'Unclear expression' }]
                }
            },
            feedback: [
                {
                    title: "Coherent response to the topic",
                    content: ` - <span class="citation-text-green">Good use of keywords</span>, <span class="citation-text-amber">but seems focused more on "rationally" than "calmly" across the whole essay</span> <cite data-cite="1" data-type="green"></cite><cite data-cite="1" data-type="amber"></cite>
 - <span class="citation-text-green">Good to bring up unsuccessful and successful attempts</span>, <span class="citation-text-amber">but for "Do you agree?" you need to state a clear stance and show it's not black-and-white - add a statement in your introduction about how much you agree/disagree</span> <cite data-cite="2" data-type="green"></cite><cite data-cite="2" data-type="amber"></cite>`
                },
                {
                    title: "Understanding of the text",
                    content: ` - <cite data-cite="3" data-type="amber">Always name characters to show your understanding</cite>
 - <span class="citation-text-green">Good quote choice</span>, <span class="citation-text-amber">but you need to follow up with explaining why this is relevant to answering the question</span> <cite data-cite="4" data-type="green"></cite><cite data-cite="4" data-type="amber"></cite>
 - <span class="text-amber">You need to write more so you can earn more points for understanding</span>`
                },
                {
                    title: "Fluent expression",
                    content: ` - <cite data-cite="5" data-type="amber">Some of your sentences are quite hard to understand. Try to always keep a clear Subject-Verb-Object (S-V-O) structure in your phrases</cite>
 - <cite data-cite="6" data-type="amber">Break up long run-on sentences for clarity</cite>
 - <cite data-cite="7" data-type="amber">Fix spelling errors throughout</cite>`
                },
                {
                    title: "Next Steps",
                    content: `Overall, just writing more (even another full paragraph) would boost your mark. If you ran out of time, we can talk about time management. Otherwise, focus on really unpacking quotes to show how they answer the question.`
                }
            ],
            highlights: {
                1: [
                    { text: 'rationality', type: 'green', comment: 'Using keyword' },
                    { text: 'acts irrationally', type: 'green', comment: null },
                    { text: 'irrational', type: 'green', comment: null },
                    { text: 'act calmly and rationally', type: 'green', comment: 'Both keywords - perfect' },
                    { text: 'Explores various concepts of balance in forms or rationality', type: 'amber', comment: 'Intro: mentions rationality but not "calmly"' },
                    { text: 'Sophocles deministes the imbalance of ones rational will lead to ones downfall', type: 'amber', comment: 'Focusing on rationality for a paragraph is okay, but you need an overall balance of "calmly" and "rationally" - maybe include a paragraph on "calmly"' },
                    { text: 'rational thinker', type: 'green', comment: null },
                    { text: 'rationally', type: 'green', comment: null }
                ],
                2: [
                    { text: 'Oedipus acts irrationally', type: 'green', comment: 'Unsuccessful - good' },
                    { text: 'the blind prophet is seen as a rational thinker', type: 'green', comment: 'Successful - good' },
                    { text: 'Explores various concepts of balance in forms or rationality.', type: 'amber', comment: 'Outline how much you agree/disagree, such as: "Sophocles shows Oedipus to be unsuccessful in seeing things calmly or rationally, while showing other characters as successful in both"' }
                ],
                3: [
                    { text: 'the blind prophet', type: 'amber', comment: 'Tiresias' }
                ],
                4: [
                    { text: '"I solved the riddle no-one else could"', type: 'green', comment: 'Good quote - keep this' },
                    { text: 'example of hubris because he places himself on a pettelstool to those who were unable to solve the riddle. Oedipus solving the riddle gets him promoted as king of Thebes. Further amplifying his hubris.', type: 'amber', comment: 'Need to unpack the quote with RELEVANCE - tie it directly to "calmly" or "rationally"' }
                ],
                5: [
                    { text: 'Oedipus the king a playwrite by Sophocles based in ancient greece.', type: 'amber', comment: 'Try: "Oedipus the King (S) was written by (V) Sophocles (O), and is based (V) in ancient Greece (O)."' },
                    { text: 'Explores various concepts of balance in forms or rationality.', type: 'amber', comment: 'Try: "The play (S) explores (V) concepts of balance and rationality (O)."' },
                    { text: 'Sophocles deministes the imbalance of ones rational will lead to ones downfall.', type: 'amber', comment: '"Sophocles (S) demonstrates (V) imbalance in rationality (O), which (S) leads (V) to downfall (O)."' },
                    { text: 'Oedipus a leader a man of hubris "I solved the riddle no-one else could"', type: 'amber', comment: 'Try: "Oedipus (S) is shown as (V) a man of hubris (O). He (S) states (V) \'I solved the riddle no-one else could\' (O), placing (V) himself (O) on a pedestal."' }
                ],
                6: [
                    { text: 'It is seen as irrational because he desnt seek to find information about the killer before letting his hubris take over and wanting to be he hero once again and ironically his irrational thinking leads to the curse being placed on himself.', type: 'amber', comment: 'Long sentence, try breaking this up' },
                    { text: 'the blind prophet is seen as a rational thinker when refusing to tell Oedipus about who the killer is in hopes he will make an impact on Oedipuses inability to see things rationally and acting out of support for the people not just himself', type: 'amber', comment: 'Another long sentence' }
                ],
                7: [
                    { text: 'playwrite', type: 'amber', comment: '*playwright' },
                    { text: 'pettelstool', type: 'amber', comment: '*pedestal' },
                    { text: 'deministes', type: 'amber', comment: '*demonstrates' },
                    { text: 'desnt', type: 'amber', comment: "*doesn't" }
                ]
            }
        }
    },
    
    // NEW example1_v2 (87-2) - inline citations with separate IDs for green/amber
    example1_v2: {
        question: "'Not if you see things calmly, rationally, as I do.' In Oedipus the King, attempts to see things calmly and rationally are unsuccessful. Do you agree?",
        text: `Oedipus the king a playwrite by Sophocles based in ancient greece. Explores various concepts of balance in forms or rationality.

Sophocles deministes the imbalance of ones rational will lead to ones downfall. Oedipus a leader a man of hubris "I solved the riddle no-one else could" example of hubris because he places himself on a pettelstool to those who were unable to solve the riddle. Oedipus solving the riddle gets him promoted as king of Thebes. Further amplifying his hubris. Oedipus acts irrationally when acting out of emotion placing a curse on whoever killed the king. In an attempt to free the people of Thebes from the curse. It is seen as irrational because he desnt seek to find information about the killer before letting his hubris take over and wanting to be he hero once again and ironically his irrational thinking leads to the curse being placed on himself.

Sophocles idolises the ability to act calmly and rationally in the peak of crisis. the blind prophet is seen as a rational thinker when refusing to tell Oedipus about who the killer is in hopes he will make an impact on Oedipuses inability to see things rationally and acting out of support for the people not just himself`,
        
        styleA: {
            feedback: [],
            highlights: {}
        },
        
        styleB: {
            justification: {
                grade: 2,
                text: '<b>Some relevant understanding</b> <cite data-cite="1" data-type="green"></cite> of the text and prompt. <b>Too brief</b> <cite data-cite="2" data-type="amber"></cite> and <b>unclear</b> <cite data-cite="3" data-type="amber"></cite> to sustain an argument.',
                reasoning: 'Essay shows basic awareness of relevant concepts but is too short and lacks clarity to demonstrate proper understanding or develop an argument.',
                highlights: {
                    1: [{ text: 'rationality', type: 'green', comment: 'Relevant keyword' }],
                    2: [{ text: 'Sophocles idolises the ability to act calmly and rationally in the peak of crisis.', type: 'amber', comment: 'Essay is incomplete - too brief' }],
                    3: [{ text: 'Oedipus the king a playwrite by Sophocles based in ancient greece.', type: 'amber', comment: 'Unclear expression' }]
                }
            },
            feedback: [
                {
                    title: "Coherent response to the topic",
                    content: ` - <span class="citation-text-green">Good use of keywords</span> <cite data-cite="1" data-type="green"></cite>, <span class="citation-text-amber">but seems focused more on "rationally" than "calmly" across the whole essay</span> <cite data-cite="2" data-type="amber"></cite>
 - <span class="citation-text-green">Good to bring up unsuccessful and successful attempts</span> <cite data-cite="3" data-type="green"></cite>, <span class="citation-text-amber">but for "Do you agree?" you need to state a clear stance and show it's not black-and-white - add a statement in your introduction about how much you agree/disagree</span> <cite data-cite="4" data-type="amber"></cite>`
                },
                {
                    title: "Understanding of the text",
                    content: ` - <cite data-cite="5" data-type="amber">Always name characters to show your understanding</cite>
 - <span class="citation-text-green">Good quote choice</span> <cite data-cite="6" data-type="green"></cite>, <span class="citation-text-amber">but you need to follow up with explaining why this is relevant to answering the question</span> <cite data-cite="7" data-type="amber"></cite>
 - <span class="text-amber">You need to write more so you can earn more points for understanding</span>`
                },
                {
                    title: "Fluent expression",
                    content: ` - <cite data-cite="8" data-type="amber">Some of your sentences are quite hard to understand. Try to always keep a clear Subject-Verb-Object (S-V-O) structure in your phrases</cite>
 - <cite data-cite="9" data-type="amber">Break up long run-on sentences for clarity</cite>
 - <cite data-cite="10" data-type="amber">Fix spelling errors throughout</cite>`
                },
                {
                    title: "Next Steps",
                    content: `Overall, just writing more (even another full paragraph) would boost your mark. If you ran out of time, we can talk about time management. Otherwise, focus on really unpacking quotes to show how they answer the question.`
                }
            ],
            highlights: {
                // Citation 1: Good use of keywords (green) - short keyword highlights
                1: [
                    { text: 'rationality', type: 'green', comment: 'Using keyword' },
                    { text: 'irrational thinking', type: 'green', comment: 'Keyword variant' },
                    { text: 'act calmly and rationally', type: 'green', comment: 'Both keywords - perfect' }
                ],
                // Citation 2: Focused more on "rationally" than "calmly" (amber) - paragraph 2 focus
                2: [
                    { text: 'imbalance of ones rational will lead to ones downfall', type: 'amber', comment: 'This paragraph focuses on rationality but doesn\'t mention "calmly" - try to balance both keywords across the essay' }
                ],
                // Citation 3: Good to bring up unsuccessful and successful attempts (green)
                3: [
                    { text: 'Oedipus acts irrationally when acting out of emotion', type: 'green', comment: 'Unsuccessful attempt - good' },
                    { text: 'Sophocles idolises the ability to act calmly and rationally in the peak of crisis', type: 'green', comment: 'Successful attempt - good' }
                ],
                // Citation 4: Need to state clear stance for "Do you agree?" (amber) - intro only
                4: [
                    { text: 'Explores various concepts of balance in forms or rationality.', type: 'amber', comment: 'Add your stance here: "Sophocles shows Oedipus to be unsuccessful in seeing things calmly or rationally, while showing other characters as successful"' }
                ],
                // Citation 5: Always name characters (amber) - specific instance
                5: [
                    { text: 'the blind prophet is seen as a rational thinker when refusing', type: 'amber', comment: 'Name the character: "Tiresias is seen as a rational thinker..."' }
                ],
                // Citation 6: Good quote choice (green)
                6: [
                    { text: '"I solved the riddle no-one else could"', type: 'green', comment: 'Good quote - keep this' }
                ],
                // Citation 7: Need to unpack quote with relevance (amber)
                7: [
                    { text: 'example of hubris because he places himself on a pettelstool to those who were unable to solve the riddle', type: 'amber', comment: 'Need to unpack the quote - tie it directly to "calmly" or "rationally"' }
                ],
                // Citation 8: Sentences hard to understand - S-V-O issues (amber)
                8: [
                    { text: 'Oedipus the king a playwrite by Sophocles based in ancient greece.', type: 'amber', comment: 'Missing verbs. Try: "Oedipus the King was written by Sophocles and is set in ancient Greece."' },
                    { text: 'Oedipus a leader a man of hubris', type: 'amber', comment: 'Missing verb. Try: "Oedipus is a leader and a man of hubris."' }
                ],
                // Citation 9: Break up long run-on sentences (amber)
                9: [
                    { text: 'It is seen as irrational because he desnt seek to find information about the killer before letting his hubris take over and wanting to be he hero once again', type: 'amber', comment: 'Long run-on sentence - break this into smaller parts' }
                ],
                // Citation 10: Fix spelling errors (amber)
                10: [
                    { text: 'playwrite', type: 'amber', comment: '*playwright' },
                    { text: 'pettelstool', type: 'amber', comment: '*pedestal' },
                    { text: 'deministes', type: 'amber', comment: '*demonstrates' },
                    { text: 'desnt', type: 'amber', comment: "*doesn't" }
                ]
            }
        }
    },
    
    example2: {
        question: "In Medea, betrayal drives both destruction and justice. Discuss",
        text: `In the play "Medea", Greek writer Euripides the audience of his time to reflect on how betrayal drives both destruction and Justice. Medea is a play written in 431BC in Ancient greek times and follows the story of Jason and the argonauts. Medea who is married to her husband Jason, They had to flee her home to corinth after. betraying her Father and Killing her brother. When Medea no longer holds any value to Jason, he betrays her and marry's Glauche the princess of Corinth and daughter of King Creon. This betrayal sends Medea to seek revenye as it drives her to get her Justice, which she believes is deserved. no matter what it takes.

Euripides positions the audience to side with Medea following Jasons betrayal even in an era where men were in charge and womens expectations were to submit. Euripides does this in the prologue by using the nurse to describe Medeas grief "...like a cloud ready to ignite into a great flame", which uses writing techniques as such as similes and foreshadowing to build imagery of a growing cloud which represents her grief and the destruction that will come once it ignites into a great flame. Euripides does this to share the emotions of grief and how emotion can be so damaging to someone especially after the betrayal of her husband who she loves so dearly. Euripides uses the chorus to speak directly to the audience in order to influence the way they see and understand the play. He uses the chorus to describe how "revenge is a bottomless well", he uses this metaphor to describe it as limitless or infinite. Whatever goes in may never come out and that is why it is so destructive.

Euripides Further expands on how medea emotion has grown and influenced the decisions she takes. Her emotion has taken over as she says that "Passion is master of my reason", Euripides gives power to her emotion by using personification with passion as her influence for reason. Euripides does this as in greek times of 431 BC Philosophers would often talk about the role of Logos and ethos. Euripides may have done this to spark debate or controversy about the play. Euripides has influenced the audience to side with medea to seek revenge after her betrayal, but her drive leads her to destruction as even she would go as far as to say she will "make corpses of my children". This use of shocking imagery and cruelty makes the audience feel discomfort as the role of a mother is to be loving not destruction. Medea goes on Further to say "Oh what a cruel curse motherhood is!" The emotional paradox Euripides uses attempts to create further discomfort as motherhood should have been seen as a blessing and not a curse.

In Ancient greek times exile would lead to losing everything, a loss so great that it was so highly feared. When Creon tells Medea she is exiled She fools him into letting her stay a day longer, Medea does this as her plan her revenge is ready and her plan for Justice is underway. She asks the audience "Do you think I would of fawned him had I not had a cunning plan in mind", Euripides uses dramatic irony and a rhetorical question to make the audience realise that manipulative tactics are lending her closer to her destructive revenge. Euripides uses the influence of Gods as plays were written for the Gods. Euripides plays with the role of Justice as he writes in the play that "the Gods know who is guilty", he does this to influence the audience as they will side with the divine authority.

Euripides has prompted The audience to side with medea following the betrayal of her one and only love, but expands on how it drives the destruction and justice in the play through the murder of her kids and princess glauche all in the name of revenge. She believes was right and just was influenced by her passion which was driven by Her Husbands betrayal.`,
        
        styleA: {
            feedback: [
                {
                    title: "What's working",
                    content: `You're <cite data-cite="1" data-type="green">weaving in 2 pieces of textual evidence per paragraph</cite> which is great <cite data-cite="2" data-type="green">(particularly using the chorus!)</cite>, while also <cite data-cite="3" data-type="green">commenting on Euripides' intent given the play's context (audience values, logos, ethos)</cite>. Keep this up!`
                },
                {
                    title: "Focus on the question",
                    subtitle: "To improve",
                    content: `<cite data-cite="4" data-type="amber">Most of what you've written is quite unrelated to the question.</cite> Highlight the key terms of the question (betrayal, destruction, justice) and ensure those are the main focus for your essay. Highlight the command term so you know what to do (e.g. "Discuss" = arguments for and against). Then plan your approach. Try BP1: betrayal drives destruction, BP2: betrayal drives justice, BP3: other factors (not betrayal) driving destruction/justice.`
                },
                {
                    title: "Practice stronger introductions",
                    subtitle: null,
                    content: `An introduction should give some brief context (1 sentence max), name a contention (e.g. betrayal versus other factors), and outline what you're going to say in your paragraphs (use the exact key terms of the question). <cite data-cite="5" data-type="amber">You've largely just summarised the plot in your introduction.</cite> Practice first writing up an essay plan which tackles the question's key terms, then writing an introduction which ticks these boxes.`
                }
            ],
            highlights: {
                1: [
                    { text: '"...like a cloud ready to ignite into a great flame"', type: 'green', comment: 'Good quote' },
                    { text: '"revenge is a bottomless well"', type: 'green', comment: 'Good quote' }
                ],
                2: [
                    { text: 'Euripides uses the chorus to speak directly to the audience in order to influence the way they see and understand the play. He uses the chorus to describe how "revenge is a bottomless well", he uses this metaphor to describe it as limitless or infinite.', type: 'green', comment: 'Great use of chorus' }
                ],
                3: [
                    { text: 'Euripides positions the audience to side with Medea following Jasons betrayal even in an era where men were in charge and womens expectations were to submit.', type: 'green', comment: 'Context: audience values' },
                    { text: 'Euripides does this as in greek times of 431 BC Philosophers would often talk about the role of Logos and ethos.', type: 'green', comment: 'Context: logos and ethos' }
                ],
                4: [
                    { text: 'Euripides positions the audience to side with Medea following Jasons betrayal even in an era where men were in charge and womens expectations were to submit.', type: 'amber', comment: 'Topic sentence: audience positioning. Where\'s the link to betrayal/destruction/justice?' },
                    { text: 'Euripides Further expands on how medea emotion has grown and influenced the decisions she takes.', type: 'amber', comment: 'Topic sentence: emotion\'s influence. Where\'s the link?' },
                    { text: 'In Ancient greek times exile would lead to losing everything, a loss so great that it was so highly feared.', type: 'amber', comment: 'Topic sentence: exile context. Where\'s the link?' },
                    { text: 'Euripides has prompted The audience to side with medea following the betrayal of her one and only love', type: 'amber', comment: 'Conclusion: audience positioning. Where\'s the link?' }
                ],
                5: [
                    { text: 'In the play "Medea", Greek writer Euripides the audience of his time to reflect on how betrayal drives both destruction and Justice. Medea is a play written in 431BC in Ancient greek times and follows the story of Jason and the argonauts. Medea who is married to her husband Jason, They had to flee her home to corinth after. betraying her Father and Killing her brother. When Medea no longer holds any value to Jason, he betrays her and marry\'s Glauche the princess of Corinth and daughter of King Creon. This betrayal sends Medea to seek revenye as it drives her to get her Justice, which she believes is deserved. no matter what it takes.', type: 'amber', comment: 'Introduction is plot summary - needs contention and paragraph outline' }
                ]
            }
        },
        
        styleB: {
            justification: {
                grade: 6,
                text: 'Essay <b>demonstrates strong understanding</b> <cite data-cite="1" data-type="green"></cite> with <b>good quotes</b> <cite data-cite="2" data-type="green"></cite> but <b>lacks</b> explicit connection to key terms. <cite data-cite="3" data-type="amber"></cite> <b>Sentence sophistication</b> needs work. <cite data-cite="4" data-type="amber"></cite>',
                reasoning: 'This is Edexia\'s thought process of deriving the grade. Strong text understanding lifts the grade, but weak task alignment and expression hold it back.',
                highlights: {
                    1: [{ text: 'Euripides positions the audience to side with Medea', type: 'green', comment: 'Good understanding of positioning' }],
                    2: [{ text: '"...like a cloud ready to ignite into a great flame"', type: 'green', comment: 'Good quote choice' }],
                    3: [{ text: 'Euripides positions the audience to side with Medea following Jasons betrayal even in an era where men were in charge', type: 'amber', comment: 'Where\'s the link to betrayal/destruction/justice?' }],
                    4: [{ text: 'Euripides does this to share the emotions of grief and how emotion can be so damaging', type: 'amber', comment: 'Sentence could be tighter' }]
                }
            },
            feedback: [
                {
                    title: "Coherent response to the topic",
                    content: ` - <cite data-cite="1" data-type="amber">Each paragraph should link back to the question explicitly</cite>
 - <cite data-cite="2" data-type="amber">You talk a lot about "revenge" but not much "justice." Make it more clear you think revenge = justice, or focus more on justice itself.</cite>`
                },
                {
                    title: "Understanding of the text",
                    content: ` - <cite data-cite="3" data-type="green">Good understanding of how Euripides positions the audience</cite>
 - <cite data-cite="4" data-type="green">Great to include the chorus and philosophical context</cite>
 - <cite data-cite="5" data-type="green">Great that you're using 2 quotes per paragraph</cite>
 - <cite data-cite="6" data-type="green">Great that you're unpacking literary techniques</cite>`
                },
                {
                    title: "Fluent expression",
                    content: ` - <cite data-cite="7" data-type="amber">Work on sentence sophistication - tighten phrasing and vary structure</cite>
 - <cite data-cite="8" data-type="amber">Several spelling/grammar errors throughout</cite>`
                },
                {
                    title: "Overall",
                    content: `Good literary analysis, but need to tie analysis more explicitly to the question. Less plot summary, more argument about how betrayal drives both destruction AND justice.`
                }
            ],
            highlights: {
                1: [
                    { text: 'Euripides positions the audience to side with Medea following Jasons betrayal even in an era where men were in charge and womens expectations were to submit.', type: 'amber', comment: 'Audience positioning - relate this to betrayal/destruction/justice' },
                    { text: 'Euripides Further expands on how medea emotion has grown and influenced the decisions she takes.', type: 'amber', comment: 'Emotion overpowering reason - relate this to betrayal/destruction/justice' },
                    { text: 'In Ancient greek times exile would lead to losing everything, a loss so great that it was so highly feared.', type: 'amber', comment: 'Exile context - relate this to betrayal/destruction/justice' }
                ],
                2: [
                    { text: 'to seek revenge', type: 'amber', comment: 'Revenge - but what about justice?' },
                    { text: 'revenge is a bottomless well', type: 'amber', comment: 'Revenge again' },
                    { text: 'to seek revenge after her betrayal', type: 'amber', comment: 'More revenge' },
                    { text: 'her destructive revenge', type: 'amber', comment: 'Revenge focus' }
                ],
                3: [
                    { text: 'Euripides positions the audience to side with Medea following Jasons betrayal even in an era where men were in charge and womens expectations were to submit.', type: 'green', comment: null }
                ],
                4: [
                    { text: 'Euripides does this as in greek times of 431 BC Philosophers would often talk about the role of Logos and ethos.', type: 'green', comment: null },
                    { text: 'Euripides uses the chorus to speak directly to the audience in order to influence the way they see and understand the play.', type: 'green', comment: null }
                ],
                5: [
                    { text: '"...like a cloud ready to ignite into a great flame"', type: 'green', comment: null },
                    { text: '"revenge is a bottomless well"', type: 'green', comment: null },
                    { text: '"Passion is master of my reason"', type: 'green', comment: null },
                    { text: '"make corpses of my children"', type: 'green', comment: null },
                    { text: '"Oh what a cruel curse motherhood is!"', type: 'green', comment: null },
                    { text: '"Do you think I would of fawned him had I not had a cunning plan in mind"', type: 'green', comment: null },
                    { text: '"the Gods know who is guilty"', type: 'green', comment: null }
                ],
                6: [
                    { text: 'which uses writing techniques as such as similes and foreshadowing to build imagery', type: 'green', comment: 'Simile + foreshadowing' },
                    { text: 'he uses this metaphor to describe it as limitless or infinite', type: 'green', comment: 'Metaphor' },
                    { text: 'Euripides gives power to her emotion by using personification', type: 'green', comment: 'Personification' },
                    { text: 'Euripides uses dramatic irony and a rhetorical question', type: 'green', comment: 'Dramatic irony' }
                ],
                7: [
                    { text: 'This betrayal sends Medea to seek revenye as it drives her to get her Justice, which she believes is deserved. no matter what it takes.', type: 'amber', comment: 'Try: "Jason\'s betrayal drives Medea to pursue what she believes is justice, no matter the cost."' },
                    { text: 'Euripides does this to share the emotions of grief and how emotion can be so damaging to someone especially after the betrayal of her husband who she loves so dearly.', type: 'amber', comment: 'Try: "Euripides explores how grief devastates, especially following betrayal by a loved one."' }
                ],
                8: [
                    { text: 'revenye', type: 'amber', comment: '*revenge' },
                    { text: "marry's", type: 'amber', comment: '*marries' },
                    { text: 'would of', type: 'amber', comment: '*would have' }
                ]
            }
        }
    },
    
    example3: {
        question: '"Survival is insufficient." To what extent does Station Eleven suggest that art and memory are essential to human survival?',
        text: `In a world shaped by crisis, the search for meaning becomes essential to the human experience. Emily St. John Mandel post-apocalyptic 'Station Eleven' examines the desired need for purpose in life. Mandel argues that true meaning in life comes not from survival alone, but art, memory, and human connection which provide purpose and healing. In the face of adversity, art serves as a lifeline, helping individuals process their experiences, and find peace amidst chaos. By overlooking the significance of everyday moments, we risk losing them, left only with the bittersweet memory of what we once took for granted. Superficial connections reveal that only true authentic relationships provide true fulfillment, offering purpose and meaning beyond mere survival.

Through this, Mandel positions his audience to view art not merely as aesthetic indulgence but moral infrastructure. The connective tissue that calls civilization to regain its humanity. Mandel portrays how art supplies both solace and ethical orientation, making it a central mechanism through which characters reconstruct identity and moral purpose after collapse. The Travelling Symphony's Creed- "Survival is insufficient" operates as a syncretic and rhetorical hinge. It's blunt, declarative form, with stark, sharp words in sequence, makes it feel like a law rather than a Sentiment, pushing readers to accept art as Normative as opposed to Optimal. Mandel amplifies this with active Verbs; performers "ignite" Community warmth, a Choice which animates theatre as an agent in place of Ornaments. The verbs are doer verbs from people, rekindling empathy and purpose. Mirroring DR Eleven comics function metaphorically, Kirsten "clings" to them - a loaded verb that literalises art as a tactical Survival Strategy - the comics undergo motifs mirror the emotional Submergence of: The Characters, creepy nostalgia, analygy and symbolic echo. When Mirand declares "I expect nothing," the tense, self-paced sentence uses Periphrasis and Finality to transform personal creation into Ethical testimony. The phrases staccato rhythm denotes regret and commands regular aligning with creative agency. Mandel's repetition of artistic motifs across timelines - Artless copy, Miranda's drawings, the Tragedy Symphonys plays - is itself a formal device. By recycling motifs and placing them in different Narrative registers, she uses repetition to persuade readers that Cultural Expression endures beyond technology, making a value claim about what society should prioritise in reconstruction. Ultimately, Mandel examines the pulse of art, illuminating the detrimental effect it has on individuals lives, ensuring the critical importance of showing it through our lives.

Mandel shuns memory as both salvific and corrosive, using juxtaposition, semantic shift, and structural fragmentation to make readers feel the mental state of remembrance. Clark's earlier life is dismissed as "a bouquet of corporate clichés" an ironic metaphor which fuses tenderness and vulgarity. "Bouquet" usually connotes intimacy, but pairing it with "corporate clichés" creates antithesis which indicts a pre-collapse value system. Years later, the lexical field returns in the more tender, "a bouquet of tiger lilies" and the reparsed "bouquet" signals deliberate semantic reduction- a shift from emptiness to authenticity that guides readers ethical recalibration. The aphoristic line "The more you remember, the more you've lost" functions as paradox; its taut synecdoche focuses readers into cognitive dissonance and induces memory to feel double edged- comforting yes, corrupting. Nondels Catalogue tapestry in the Museum of Civilization - listing 'red stiletto heels' & an 'iphone' & a 'Sam globe' in clipped, paratactic sequence - strips these objects of their former glamour and reassigns insignia to the mundane. The blunt listing words to confer sacredness on objects that were once disposable. Nondel thus implies loss sharpens perception- that only a retrospect to the ordinary fragments of life reveal their quieter significance. By inviting readers to view these objects through Clark's reveres laws, Mendel reframes consumer detritus into Ethical artefact. Promptly recognising the meaning is Constructed through meaning itself. Crucially, Mendels non-linear form is not stylistic circumstance but humanistic enactment. The fractured timeline invites readers to perform the act of remembering themselves, thereby aligning us with the survivors labour of salvaging meaning from ordinary memories. By this light, Mendel expertly demonstrates the overarching purpose of connection not conquer within Survival. Here, allowing human survival to flourish in times of despair.

Mandel develops the moral necessity of authentic connection by contrasting performative pre-collapse intimacy with post-collapse practices of care and her careful diction pushes readers to judge the difference. To expose the hollowness of Arthur's public charm, Mundy frames him within an exhibitive scene of affection. Arthur "inge" - "cary a small by" while "bared up at his feetes fale" while Arthur "Smiled at the camera" is tightly controlled language. The juxtaposition of spontaneous joy with the instrumental "smiled at the camera" creates irony. Mundy's choice of the prepositional phrase "as the camera" distances Arthur emotionally, inviting reader scepticism toward medieval intimacy. Observing the contrived elegance of Arthur's dinner party, Mundy remarks thus the dinner lungs like a divan" flusters life into display through metaphor, and The hub "lungs" encages readers & to adept her detailed vantage point. This distance expresses artifice. The noun "friendlessness," Stark and clinical, compressing complex emotional deficit into a single industry term; impelling speculation that loneliness is a civic problem rather than a private falling. After The collapse, verbs of mortality dominate The text: The Travelling symphony "performs", "travels" and "rescues". Jeans evolution is charted through verbs of Service and cure, as he moves from paper-pusher to healer, articulating the idea ethical life is enacted, through Service. By alligning diction - spectacle verbs versus cure verbs - with Mendl consequence, Mendl positions her audience to value empathy and communal obligation compared to fame and technology void comforts. In Say So, Mandel formulates the ideology of draft human connection which stems from The acts of memory and art. Ideally, successful contriving the fact of art and memes essence & human survival

Ultimately Mandel explores the concepts of art and go and merry while attributing them towards The Backbone of establishing human connection. Which in turn, fuels The basis of a meaningful human experience.`,
        
        styleA: {
            feedback: [
                {
                    title: "What's working",
                    content: `You're <cite data-cite="1" data-type="green">using highly advanced vocabulary</cite> which really adds a "wow" factor to your writing. You're <cite data-cite="2" data-type="green">weaving in evidence really well (many per paragraph, including single-word quotes)</cite>, bringing up <cite data-cite="3" data-type="green">sophisticated ideas (e.g. paradox)</cite>, and <cite data-cite="4" data-type="green">framing analysis through authorial intent</cite>.`
                },
                {
                    title: "Focus on the question's key terms",
                    subtitle: "To improve",
                    content: `<cite data-cite="5" data-type="amber">"To what extent" requires you to present arguments for and against. Your first 2 paragraphs focus only on arguing that art and memory *are* essential, and your third paragraph lacks connection to "art", "memory" or "survival".</cite> Make sure to first write an essay plan which sticks to the question, and make your 3rd paragraph a counterargument for "To what extent" questions.`
                },
                {
                    title: "Work in more macro-level argument",
                    subtitle: null,
                    content: `Your paragraphs should contain a balance of macroanalysis and microanalysis, all of which is clearly/explicitly related to answering the question. <cite data-cite="6" data-type="amber">Your microanalysis (specific word choices by the author) is very strong and shows great text understanding</cite>, however, you don't incorporate any macro or thematic analysis, and often <cite data-cite="7" data-type="amber">the connection between your evidence and the question is unclear; you make a forced link at the end of paragraphs, not throughout</cite>. A larger focus on key terms and macro analysis (themes, characterisation, etc.) would likely solve this.`
                },
                {
                    title: "Less is more",
                    subtitle: null,
                    content: `Your vocabulary (the words you have) is extremely advanced, however your diction (how you use the words) needs work. <cite data-cite="8" data-type="amber">You compile compound sentence after compound sentence, and often pack in many advanced words as you can, which actually ends up obscuring your point and confusing the reader.</cite> Pair it back a little, use more simple sentences, start with a clear "what am I trying to say?" and ensure you're deploying your advanced vocabulary only where it can *enhance* meaning, not just being advanced for the sake of it.`
                }
            ],
            highlights: {
                1: [
                    { text: 'aesthetic indulgence', type: 'green', comment: null },
                    { text: 'moral infrastructure', type: 'green', comment: null },
                    { text: 'salvific and corrosive', type: 'green', comment: null },
                    { text: 'semantic reduction', type: 'green', comment: null },
                    { text: 'cognitive dissonance', type: 'green', comment: null },
                    { text: 'paratactic sequence', type: 'green', comment: null }
                ],
                2: [
                    { text: '"Survival is insufficient"', type: 'green', comment: null },
                    { text: '"ignite"', type: 'green', comment: null },
                    { text: '"clings"', type: 'green', comment: null },
                    { text: '"I expect nothing,"', type: 'green', comment: null },
                    { text: '"a bouquet of corporate clichés"', type: 'green', comment: null },
                    { text: '"a bouquet of tiger lilies"', type: 'green', comment: null },
                    { text: '"The more you remember, the more you\'ve lost"', type: 'green', comment: null },
                    { text: '"smiled at the camera"', type: 'green', comment: null },
                    { text: '"performs", "travels" and "rescues"', type: 'green', comment: null }
                ],
                3: [
                    { text: 'functions as paradox', type: 'green', comment: 'Paradox identified' },
                    { text: 'creates antithesis', type: 'green', comment: 'Antithesis' },
                    { text: 'creates irony', type: 'green', comment: 'Irony' },
                    { text: 'juxtaposition', type: 'green', comment: 'Juxtaposition' }
                ],
                4: [
                    { text: 'Mandel positions his audience to view art not merely as aesthetic indulgence but moral infrastructure', type: 'green', comment: null },
                    { text: 'Mandel portrays how art supplies both solace and ethical orientation', type: 'green', comment: null },
                    { text: 'pushing readers to accept art as Normative', type: 'green', comment: null },
                    { text: 'Mendel reframes consumer detritus into Ethical artefact', type: 'green', comment: null }
                ],
                5: [
                    { text: 'Mandel develops the moral necessity of authentic connection by contrasting performative pre-collapse intimacy with post-collapse practices of care and her careful diction pushes readers to judge the difference.', type: 'amber', comment: 'Paragraph 3: where\'s "art", "memory" or "survival"?' }
                ],
                6: [
                    { text: 'It\'s blunt, declarative form, with stark, sharp words in sequence', type: 'amber', comment: 'Microanalysis: word choice' },
                    { text: 'a loaded verb that literalises art as a tactical Survival Strategy', type: 'amber', comment: 'Microanalysis: single verb' },
                    { text: 'The phrases staccato rhythm denotes regret', type: 'amber', comment: 'Microanalysis: rhythm' },
                    { text: '"Bouquet" usually connotes intimacy, but pairing it with "corporate clichés" creates antithesis', type: 'amber', comment: 'Microanalysis: word pairing' }
                ],
                7: [
                    { text: 'Ultimately, Mandel examines the pulse of art, illuminating the detrimental effect it has on individuals lives, ensuring the critical importance of showing it through our lives.', type: 'amber', comment: 'Unclear - what are you trying to say?' },
                    { text: 'By this light, Mendel expertly demonstrates the overarching purpose of connection not conquer within Survival.', type: 'amber', comment: 'Forced link to question at end' }
                ],
                8: [
                    { text: 'The Travelling Symphony\'s Creed- "Survival is insufficient" operates as a syncretic and rhetorical hinge. It\'s blunt, declarative form, with stark, sharp words in sequence, makes it feel like a law rather than a Sentiment, pushing readers to accept art as Normative as opposed to Optimal.', type: 'amber', comment: 'Try: "The Symphony\'s creed \'Survival is insufficient\' uses stark, declarative language to elevate art from optional to essential."' },
                    { text: 'Nondels Catalogue tapestry in the Museum of Civilization - listing \'red stiletto heels\' & an \'iphone\' & a \'Sam globe\' in clipped, paratactic sequence - strips these objects of their former glamour and reassigns insignia to the mundane.', type: 'amber', comment: 'Try: "The Museum\'s catalogue lists everyday objects like \'red stilettos\' and \'iphones\', transforming disposable items into sacred artifacts."' }
                ]
            }
        },
        
        styleB: {
            justification: {
                grade: 7,
                text: 'Essay shows <b>excellent microanalysis</b> <cite data-cite="1" data-type="green"></cite> and <b>advanced vocabulary</b> <cite data-cite="2" data-type="green"></cite> but <b>only argues one side</b>. <cite data-cite="3" data-type="amber"></cite> <b>Complex sentences</b> obscure meaning. <cite data-cite="4" data-type="amber"></cite>',
                reasoning: 'Strong analytical skills and vocabulary push the grade up, but one-sided argument and overly complex expression prevent a higher mark.',
                highlights: {
                    1: [{ text: 'It\'s blunt, declarative form, with stark, sharp words in sequence', type: 'green', comment: 'Excellent microanalysis of language' }],
                    2: [{ text: 'syncretic and rhetorical hinge', type: 'green', comment: 'Advanced vocabulary' }],
                    3: [{ text: 'Within the novel station eleven, the extent of Arts significance', type: 'amber', comment: 'Only argues art IS significant, not extent' }],
                    4: [{ text: 'The Travelling Symphony\'s Creed- "Survival is insufficient" operates as a syncretic and rhetorical hinge. It\'s blunt, declarative form, with stark, sharp words in sequence, makes it feel like a law rather than a Sentiment, pushing readers to accept art as Normative as opposed to Optimal.', type: 'amber', comment: 'Sentence is too long and complex' }]
                }
            },
            feedback: [
                {
                    title: "Coherent response to the topic",
                    content: ` - <cite data-cite="1" data-type="amber">"To what extent" requires arguments for AND against - you only argue one side</cite>
 - <cite data-cite="2" data-type="amber">Third paragraph doesn't connect to "art", "memory" or "survival" - write an essay plan first</cite>`
                },
                {
                    title: "Understanding of the text",
                    content: ` - <cite data-cite="3" data-type="green">Excellent grasp of sophisticated literary concepts</cite>
 - <cite data-cite="4" data-type="green">Strong understanding of authorial intent and positioning</cite>
 - <cite data-cite="5" data-type="green">Great use of quotes throughout, including single-word quotes</cite>
 - <cite data-cite="6" data-type="green">Excellent microanalysis - you analyze specific word choices really well</cite>
 - <span class="text-amber">Include more macroanalysis (themes, structure, characterisation, etc.), rather than doing microanalysis exclusively</span>
 - <cite data-cite="7" data-type="amber">Link evidence to the question throughout paragraphs, not just at the end (more macro should help with this)</cite>`
                },
                {
                    title: "Fluent expression",
                    content: ` - <cite data-cite="8" data-type="green">Highly advanced vocabulary adds sophistication</cite>
 - <cite data-cite="9" data-type="amber">Too many compound sentences with packed-in advanced words obscures your point</cite>
 - <cite data-cite="10" data-type="amber">Use advanced vocabulary to enhance meaning, not just for the sake of it</cite>`
                },
                {
                    title: "Overall",
                    content: ` - Strong analytical skills and impressive vocabulary, but focus on making your argument clear and explicitly tied to the question's key terms throughout.`
                }
            ],
            highlights: {
                1: [
                    { text: 'Mandel argues that true meaning in life comes not from survival alone, but art, memory, and human connection', type: 'amber', comment: 'Arguing YES to the question' },
                    { text: 'art serves as a lifeline', type: 'amber', comment: 'Still arguing YES' }
                ],
                2: [
                    { text: 'Mandel develops the moral necessity of authentic connection by contrasting performative pre-collapse intimacy with post-collapse practices of care', type: 'amber', comment: 'Where\'s "art", "memory" or "survival"?' }
                ],
                3: [
                    { text: 'paradox', type: 'green', comment: null },
                    { text: 'antithesis', type: 'green', comment: null },
                    { text: 'irony', type: 'green', comment: null },
                    { text: 'juxtaposition', type: 'green', comment: null },
                    { text: 'semantic shift', type: 'green', comment: null },
                    { text: 'synecdoche', type: 'green', comment: null }
                ],
                4: [
                    { text: 'Mandel positions his audience to view art', type: 'green', comment: null },
                    { text: 'pushing readers to accept art', type: 'green', comment: null },
                    { text: 'Mendel reframes consumer detritus', type: 'green', comment: null },
                    { text: 'Mendl positions her audience to value empathy', type: 'green', comment: null }
                ],
                5: [
                    { text: '"Survival is insufficient"', type: 'green', comment: null },
                    { text: '"ignite"', type: 'green', comment: null },
                    { text: '"clings"', type: 'green', comment: null },
                    { text: '"I expect nothing,"', type: 'green', comment: null },
                    { text: '"a bouquet of corporate clichés"', type: 'green', comment: null },
                    { text: '"a bouquet of tiger lilies"', type: 'green', comment: null },
                    { text: '"The more you remember, the more you\'ve lost"', type: 'green', comment: null },
                    { text: '"smiled at the camera"', type: 'green', comment: null },
                    { text: '"performs", "travels" and "rescues"', type: 'green', comment: null }
                ],
                6: [
                    { text: 'It\'s blunt, declarative form, with stark, sharp words in sequence', type: 'green', comment: 'Word choice analysis' },
                    { text: 'a loaded verb that literalises art', type: 'green', comment: 'Single verb analysis' },
                    { text: 'The phrases staccato rhythm', type: 'green', comment: 'Rhythm analysis' },
                    { text: '"Bouquet" usually connotes intimacy, but pairing it with "corporate clichés" creates antithesis', type: 'green', comment: 'Word pairing analysis' }
                ],
                7: [
                    { text: 'Ultimately, Mandel examines the pulse of art, illuminating the detrimental effect it has on individuals lives, ensuring the critical importance of showing it through our lives.', type: 'amber', comment: 'Unclear connection to question' },
                    { text: 'By this light, Mendel expertly demonstrates the overarching purpose of connection not conquer within Survival.', type: 'amber', comment: 'Forced link at paragraph end' }
                ],
                8: [
                    { text: 'aesthetic indulgence', type: 'green', comment: null },
                    { text: 'moral infrastructure', type: 'green', comment: null },
                    { text: 'salvific and corrosive', type: 'green', comment: null },
                    { text: 'cognitive dissonance', type: 'green', comment: null }
                ],
                9: [
                    { text: 'The Travelling Symphony\'s Creed- "Survival is insufficient" operates as a syncretic and rhetorical hinge. It\'s blunt, declarative form, with stark, sharp words in sequence, makes it feel like a law rather than a Sentiment, pushing readers to accept art as Normative as opposed to Optimal.', type: 'amber', comment: 'Over-packed with advanced words' },
                    { text: 'Nondels Catalogue tapestry in the Museum of Civilization - listing \'red stiletto heels\' & an \'iphone\' & a \'Sam globe\' in clipped, paratactic sequence - strips these objects of their former glamour and reassigns insignia to the mundane.', type: 'amber', comment: 'Too complex - simplify' }
                ],
                10: [
                    { text: 'syncretic and rhetorical hinge', type: 'amber', comment: 'Do readers know what this means?' },
                    { text: 'Normative as opposed to Optimal', type: 'amber', comment: 'Unclear use of advanced terms' },
                    { text: 'Periphrasis and Finality', type: 'amber', comment: 'Does this enhance meaning?' }
                ]
            }
        }
    },
    
    example67: {
        question: "How does Euripides use Medea's suffering to challenge the expectations placed on women in ancient Greek society?",
        text: `Euripides' "Medea" is a play written during ancient Greek times in approximately 600 BC. The play aimed to entertain and satisfy the qualities that were demanded by the Athenian audience. During this time period, societal expectations included inequalities that were favourable to males, such as the the event of a man having multiple wives being considered normal, and that women are expected to allow these acts to happen out of respect for their husbands. Euripides uses Medea both a play and a tragedy that tells the story of a spurred woman who is wronged by her husband, to criticize and challenge the expectations placed on women in ancient Greek society. It is through themes of revenge, Justice and Gender aims to highlight that Euripides aims to highlight the unjust limitations of female roles during this era.

Euripides utilises the concept of revenge to criticize the predispositions of women in ancient Greek society by presenting Medea as being equally capable of performing savage, ruthless and so-called 'male' activities. During the time period of Medea' being written, it was common for male conflicts and disputes to be settled with violent acts, such as murder. Furthermore, Conflicts between females were expected to be handled by males, such as fathers or partners, because women were Pecieved as being physically incapable resolving issues with violence. However, Medea, whilst Seeking revenge on her husband States that a "wronged woman" is capable of becoming "the most savage creatuve." Implying that She is capable of performing heinous crimes, that are have been revealed later in the text to consist of killing her children in order by bringing suffering upon Jason. Euripides aims to Provoke reflection upon the audience, and to make them reconsider the true strength of the female sex. It is through Medea's unwaivering determination to strike back at Jason that Euripides endorses the idea of indifferent Physical strength between man and between and simultaneously opposes the unjust norms placed on women.

Justice refers to the event of achieving an outcome that is morally right. Euripides uses the theme of injustice to provide clarity and an alternative viewpoint on the expectations placed on women for the predominantly male audience. In the text, the Chorus aims to resemble the thoughts and opinions of the audience. In response to Jason trying to justify his disloyalty towards Medea, the chorus responds to Jason, rebuking that he has "acted wrongly" and is "mistreating" his wife. This implication of the Chorus attempts to persuade the audience to consider a parallel situation where a female mistreats her husband, with the intent of questioning the audience on what truly makes one situation acceptable but not the other? Euripides aims to separate the audience's expectations on women from Medea's situation, and to provide a clear lack of contrast between two situations, endorses that both events should be equally unacceptable without the unjust restrictions of the role of women in society.

Additionally, Euripides utilises the theme of gender to highlight the importance for women despite their expected roles. After discovering Jason's affair, Medea states that women are the "most miserable creatures" due to their lack of a freedom during the Ancient Greek period. Euripides uses Medea's grief in order to spark emotions of empathy and understanding across the audience, and to highlight the negative effects that are a result of the expectations of women in society.

Ultimately, Euripides uses his play 'Medea' to shine a light on the unequal expectations between genders in ancient Greek society, particularly through the use of revenge, justice and gender, but predominantly through Medea's suffering. Euripides fights for a call to action and a reconsidering of the role of women in society, as he believes they are limited by these implications.`,
        
        styleA: {
            feedback: [
                {
                    title: "What's working",
                    content: `You've <cite data-cite="1" data-type="green">understood the question</cite>, and you're <cite data-cite="2" data-type="green">showing good knowledge of the text</cite>. Great job on <cite data-cite="3" data-type="green">sticking to the "how" command term by showing "how" Euripides uses themes to achieve his goal</cite>, and <cite data-cite="4" data-type="green">working in authorial intent with context!</cite>`
                },
                {
                    title: "Include techniques, not just themes",
                    subtitle: "To improve",
                    content: `Themes are good for answering a "how" question, but we need technique analysis as well. <cite data-cite="5" data-type="amber">You've built your 3 body paragraphs each around a theme, when at least one of these should be around technique.</cite> Brush up on the kinds of techniques playwrights can use (e.g. story structure, form, characterisation, stage directions, literary devices) and take notes on what the author has used to build your confidence in lead up to the exam.`
                },
                {
                    title: "Use more evidence",
                    subtitle: null,
                    content: `Aim for two pieces of evidence per paragraph. <cite data-cite="6" data-type="amber">You're currently using one main piece of evidence per paragraph</cite>, which is great so far, but the next step is to aim for two unique pieces of evidence per paragraph. Try to pull the two pieces from different characters and explain how they both prove the same point.`
                },
                {
                    title: null,
                    subtitle: null,
                    content: `Also, <cite data-cite="7" data-type="amber">your 3rd paragraph is quite underdeveloped</cite> - did you run out of time, or were you not sure what to say?`
                }
            ],
            highlights: {
                1: [
                    { text: 'How does Euripides use Medea\'s suffering to challenge the expectations placed on women', type: 'green', comment: null },
                    { text: 'It is through themes of revenge, Justice and Gender', type: 'green', comment: null }
                ],
                2: [
                    { text: 'During this time period, societal expectations included inequalities that were favourable to males', type: 'green', comment: null },
                    { text: 'In response to Jason trying to justify his disloyalty towards Medea, the chorus responds to Jason, rebuking that he has "acted wrongly" and is "mistreating" his wife.', type: 'green', comment: null }
                ],
                3: [
                    { text: 'Euripides utilises the concept of revenge to criticize the predispositions of women', type: 'green', comment: '"How" - using revenge' },
                    { text: 'Euripides uses the theme of injustice to provide clarity', type: 'green', comment: '"How" - using injustice' },
                    { text: 'Euripides utilises the theme of gender to highlight the importance for women', type: 'green', comment: '"How" - using gender' }
                ],
                4: [
                    { text: 'Euripides aims to Provoke reflection upon the audience', type: 'green', comment: null },
                    { text: 'Euripides uses Medea\'s grief in order to spark emotions of empathy', type: 'green', comment: null }
                ],
                5: [
                    { text: 'Euripides utilises the concept of revenge to criticize the predispositions of women in ancient Greek society by presenting Medea as being equally capable of performing savage, ruthless and so-called \'male\' activities.', type: 'amber', comment: 'Paragraph 1: theme-based' },
                    { text: 'Justice refers to the event of achieving an outcome that is morally right. Euripides uses the theme of injustice to provide clarity and an alternative viewpoint on the expectations placed on women for the predominantly male audience.', type: 'amber', comment: 'Paragraph 2: theme-based' },
                    { text: 'Additionally, Euripides utilises the theme of gender to highlight the importance for women despite their expected roles.', type: 'amber', comment: 'Paragraph 3: theme-based' }
                ],
                6: [
                    { text: 'Medea, whilst Seeking revenge on her husband States that a "wronged woman" is capable of becoming "the most savage creatuve."', type: 'amber', comment: 'Two quotes, but they make the same point = one piece of evidence. Try using quotes that make different points.' },
                    { text: 'In response to Jason trying to justify his disloyalty towards Medea, the chorus responds to Jason, rebuking that he has "acted wrongly" and is "mistreating" his wife.', type: 'amber', comment: 'Two quotes making the same point again = one piece of evidence' }
                ],
                7: [
                    { text: 'Additionally, Euripides utilises the theme of gender to highlight the importance for women despite their expected roles. After discovering Jason\'s affair, Medea states that women are the "most miserable creatures" due to their lack of a freedom during the Ancient Greek period. Euripides uses Medea\'s grief in order to spark emotions of empathy and understanding across the audience, and to highlight the negative effects that are a result of the expectations of women in society.', type: 'amber', comment: 'Short paragraph - needs development' }
                ]
            }
        },
        
        styleB: {
            justification: {
                grade: 6,
                text: '<b>Directly addresses</b> <cite data-cite="1" data-type="green"></cite> the task with <b>clear structure</b> <cite data-cite="2" data-type="green"></cite> and relevant evidence. Claims are often <b>general</b> <cite data-cite="3" data-type="amber"></cite> and <b>not analysed deeply enough</b>. <cite data-cite="4" data-type="amber"></cite>',
                reasoning: 'Good task alignment and structure, but claims lack depth of analysis. Evidence is present but not unpacked sufficiently.',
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
        }
    },
    
    example06: {
        question: "'Not if you see things calmly, rationally, as I do.' In Oedipus the King, attempts to see things calmly and rationally are unsuccessful. Do you agree?",
        text: `Sophocles Oedipus the King explores the great control and support and attributes a leader requires to have control of it's people. As so Sophocles expands upon seeing having the ability to act calmly and rationally are the great characteristics of a leader. Revealing to the Athenian audience that when a leader is posed with aggressive nature they find themselve unbalanced. Sophocles explores Oedipus' downfall as his inability to act calmly and with reason led to his and Thebes tragedy.

Sophocles reveals to the that when leadership is consumed by excessive pride and control leaders fail to see the actions they need to take. Oedipus' downfall highlights his lack of rationality as he fails to see things calmly. Intially he is seen as a good leader, stating to his people "I'm ready to help, I'll do anything," expressing to the people of Thebes that he will solve this raging plague. But due to Oedipus' inability to see the truth he is constantly stuck obsessed with the great power and control. in the attempt to protect the city of Thebes he puts himself first, instead of acting rationally when he is warned by Creon "don't harvest it, don't nurse it in your soil, root it out!" He intially goes back to the murder of Laius. Instead of reasuring his people he assures Thebes that this needs to be solved "as the same violent hand may murder me," Highlighting his own seffish desires and authority is much more important than the people praying at his feet for help. Demonstrating Oedipus' lack of care for his people as he is too consumed with his reputation that he needs to continue, to be the highest of leaders. But when Oedipus dismisses all warnings he starts to reveal his own selfish desires.

Sophocles expands upon that when leaders act to calmly they are unable to make correct decisions. Oedipus highlights that his willingness to seek the truth is the only thing that is important, dismissing all warnings from Tiresias that "The pain knowing the truth is "painful for you and me," highlighting that Oedipus' willingness to solve the murder is not acting calmly, it is putting more ~~pressure~~ onto his equilibrium and is bound to break his stability at any moment. Due to Oedipus' determination to see the truth he revels in bringing everything to light, stating "I must bring what is dark to light" revealing that his selfish desires are not calm or rational. When Oedipus is challenged for his leadership, he acts aggressively. Due to Oedipus' persisience blindness to the truth his willingness to solve the murder of Laius creates tensions between leaders. Tiresias acts rationally stating to Oedipus "you bear your burdens, I'll burden mine," that if Oedipus doesn't dismiss the investigation he will steer Thebes into the raging storm of death. Oedipus dismisses all warning and thinks that this is an attempt to steal his power, putting aside all cwe for his people to uncover the murder, enflicting all of his determination to solve the case because he had been previously been successful. Sophocles states that when leaders dismiss all warnings it leads to the destruction of Thebes.

Sophocles persues that self-desires demonstrate the inability to act calmly leads to destruction and death. Despite "Thebes dying" Oedipus constantly continues to put his own self-desires first, putting aside the people of Thebes. Evoking vivid imagery of their heads drowning on the surface, of being hit by "red waves of death" creating an illusion of laching leadership battling in the eye of the storm, whilst Oedipus continues to seek the truth "I must know the truth, I must see it all," highlighting his poor leadership and selfish desires. Leading to him being warned by Jocasta "It's all chance, chance rules our lives," expressing ~~her~~ begging Oedipus to stop the search at once as the pain will be unbearable. In all warning and signs of death Oedipus continues to show his lack of reasoning and "stands revealed at last." This willingness to seek the truth has led him to be revealed to the light and all the pain that comes with it. As the Chorus reinforces "the pain we inflict upon ourselves, but most of all," that Oedipus' actions ~~both~~ where due to a lack of reasoning, this inability to care for his people led to becoming an unsucessful hero, restoring Sophocles message that a wise leader requires to be calm and act rationally to be sucessful.

Sophocles explores Oedipus' downfall to reveal that when leaders fail to make the right decisions they cause destruction. By reinforcing that selfish desires effect leadership as leaders fail to see the problems that occur in the city, Revealing Thebes required a leader that was able to be calm and care for its people, not one that lacks the ability to be caring, as it results in destruction.`,
        
        styleA: {
            feedback: [
                {
                    title: "What's working",
                    content: `You're <cite data-cite="1" data-type="green">weaving in the theme of leadership</cite>, which is great flavour to add on top of what the question is asking. You're also <cite data-cite="2" data-type="green">using multiple pieces of evidence in every paragraph</cite>, and <cite data-cite="3" data-type="green">showing interactions between characters</cite>, which shows you really understand the text.`
                },
                {
                    title: "Focus on keywords",
                    subtitle: "To improve",
                    content: `<cite data-cite="4" data-type="amber">The question's keywords of "calmly and rationally" need tight alignment. Your focus on leadership is a great angle to take, however "calmly and rationally" should be the main focus (leadership should be extra flavour, not the central focus), and you sometimes confuse "seeing calmly and rationally" for "seeing truth."</cite> When planning, highlight the key words and make sure you keep a tight focus on them.`
                },
                {
                    title: "Provide a counterargument",
                    subtitle: null,
                    content: `<cite data-cite="5" data-type="amber">The question's command term is "Do you agree?" which requires you to present arguments for and against, in this case showing both successful and unsuccessful attempts. All of your paragraphs argue the unsuccessful side</cite>, when you could be working in successful attempts, especially from other characters (always good to analyse many characters). Whenever you see a command term like this, try planning out your paragraphs in a "Yes, No, Maybe" structure, for example:
BP1 (yes): Oedipus is unsuccessful
BP2 (no): Creon is successful
BP3 (maybe): Jocasta has mixed success
Conclusion: State your stance`
                }
            ],
            highlights: {
                1: [
                    { text: 'a leader requires to have control', type: 'green', comment: null },
                    { text: 'the great characteristics of a leader', type: 'green', comment: null },
                    { text: 'leadership is consumed by excessive pride', type: 'green', comment: null },
                    { text: 'a good leader', type: 'green', comment: null },
                    { text: 'the highest of leaders', type: 'green', comment: null },
                    { text: 'When Oedipus is challenged for his leadership, he acts aggressively', type: 'green', comment: null },
                    { text: 'laching leadership battling in the eye of the storm', type: 'green', comment: null },
                    { text: 'his poor leadership', type: 'green', comment: null }
                ],
                2: [
                    { text: '"I\'m ready to help, I\'ll do anything,"', type: 'green', comment: null },
                    { text: '"don\'t harvest it, don\'t nurse it in your soil, root it out!"', type: 'green', comment: null },
                    { text: '"as the same violent hand may murder me,"', type: 'green', comment: null },
                    { text: '"The pain knowing the truth is "painful for you and me,"', type: 'green', comment: null },
                    { text: '"I must bring what is dark to light"', type: 'green', comment: null },
                    { text: '"you bear your burdens, I\'ll burden mine,"', type: 'green', comment: null },
                    { text: '"Thebes dying"', type: 'green', comment: null },
                    { text: '"red waves of death"', type: 'green', comment: null },
                    { text: '"I must know the truth, I must see it all,"', type: 'green', comment: null },
                    { text: '"It\'s all chance, chance rules our lives,"', type: 'green', comment: null },
                    { text: '"stands revealed at last."', type: 'green', comment: null },
                    { text: '"the pain we inflict upon ourselves, but most of all,"', type: 'green', comment: null }
                ],
                3: [
                    { text: 'In response to Jason trying to justify his disloyalty towards Medea, the chorus responds to Jason', type: 'green', comment: 'Character interaction' },
                    { text: 'dismissing all warnings from Tiresias', type: 'green', comment: 'Character interaction' },
                    { text: 'Tiresias acts rationally stating to Oedipus', type: 'green', comment: 'Character interaction' }
                ],
                4: [
                    { text: 'seek the truth', type: 'amber', comment: 'Not "calmly and rationally"' },
                    { text: 'see the truth', type: 'amber', comment: 'Confused with keywords' },
                    { text: 'bringing everything to light', type: 'amber', comment: 'Truth focus, not calm/rational' }
                ],
                5: [
                    { text: 'Sophocles reveals to the that when leadership is consumed by excessive pride and control leaders fail to see the actions they need to take. Oedipus\' downfall highlights his lack of rationality as he fails to see things calmly.', type: 'amber', comment: 'Paragraph 1: unsuccessful' },
                    { text: 'Sophocles expands upon that when leaders act to calmly they are unable to make correct decisions.', type: 'amber', comment: 'Paragraph 2: unsuccessful' },
                    { text: 'Sophocles persues that self-desires demonstrate the inability to act calmly leads to destruction and death.', type: 'amber', comment: 'Paragraph 3: unsuccessful' }
                ],
                6: [
                    { text: 'Medea, whilst Seeking revenge on her husband States that a "wronged woman" is capable of becoming "the most savage creatuve."', type: 'amber', comment: 'Two quotes, but they make the same point = one piece of evidence. Try using quotes that make different points.' },
                    { text: 'In response to Jason trying to justify his disloyalty towards Medea, the chorus responds to Jason, rebuking that he has "acted wrongly" and is "mistreating" his wife.', type: 'amber', comment: 'Two quotes making the same point again = one piece of evidence' }
                ],
                7: [
                    { text: 'Additionally, Euripides utilises the theme of gender to highlight the importance for women despite their expected roles. After discovering Jason\'s affair, Medea states that women are the "most miserable creatures" due to their lack of a freedom during the Ancient Greek period. Euripides uses Medea\'s grief in order to spark emotions of empathy and understanding across the audience, and to highlight the negative effects that are a result of the expectations of women in society.', type: 'amber', comment: 'Short - needs more development' }
                ]
            }
        },
        
        styleB: {
            justification: {
                grade: 6,
                text: '<b>Frequent evidence</b> but <b>leadership focus overshadows</b> the question. <b>Repetitive</b> and <b>one-sided</b>.',
                reasoning: 'Strong text understanding and evidence use, but focus on leadership theme distracts from the actual question. Repetitive paragraph structure and lack of counterargument prevent reaching higher bands.',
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
        }
    },
    
    example66: {
        question: '"Oh Oedipus, king of the land, our greatest power!" How does Sophocles explore the limits of power in Oedipus the King?',
        text: `Written by Sophocles in Ancient Athenian times, first performed in 429BC, Oedipus The King explores the limits of power one can have. Sophocles explores the limits of power, showcasing that the true power comes from the Gods. Exceeding your limits of power leads to hubris. Not knowing who yeilds the true power leads to ones fate. Ones fate shows they have no power.

Sophocles demonstrates through the use of the chorus, how boosting ones confidence usually fulfils ones ego leading to hubris. "Oh Oedipus, king of the Land, our greatest power!" As a king during ancient athenian times, Oedipus showed how the king had power over his people, but the Omnipower of the Gods was still at the highest regard. This was shown as irrelevant to Oedipus as he believed that he himself had power like the Gods due to his hubris.`,
        
        styleA: {
            feedback: [
                {
                    title: "What's working",
                    content: `You've made a start - <cite data-cite="1" data-type="green">identifying important ideas about power, hubris, and fate</cite>, so you're clearly thinking about the question.`
                },
                {
                    title: "Try fitting in a new quote",
                    subtitle: "To improve",
                    content: `<cite data-cite="2" data-type="amber">You've used the quote from the question, but you need to show you've read the play by knowing who said it, or bringing in something of your own.</cite> If you're pressed for time, including some relevant quotes can be a good way to show your understanding and boost your mark. Try building up a bank of quotes from the text which you can use for different purposes in the exam.`
                },
                {
                    title: null,
                    subtitle: null,
                    content: `But just <cite data-cite="3" data-type="amber">writing more (even another paragraph)</cite> could boost you a mark. Did you run out of time?`
                }
            ],
            highlights: {
                1: [
                    { text: 'power', type: 'green', comment: null },
                    { text: 'hubris', type: 'green', comment: null },
                    { text: 'fate', type: 'green', comment: null }
                ],
                2: [
                    { text: '"Oh Oedipus, king of the Land, our greatest power!"', type: 'amber', comment: 'Quote from question - who said this?' }
                ],
                3: [
                    { text: 'Sophocles demonstrates through the use of the chorus, how boosting ones confidence usually fulfils ones ego leading to hubris. "Oh Oedipus, king of the Land, our greatest power!" As a king during ancient athenian times, Oedipus showed how the king had power over his people, but the Omnipower of the Gods was still at the highest regard. This was shown as irrelevant to Oedipus as he believed that he himself had power like the Gods due to his hubris.', type: 'amber', comment: 'Very short - needs more development' }
                ]
            }
        },
        
        styleB: {
            justification: {
                grade: 1,
                text: '<b>Barely started</b> <cite data-cite="1" data-type="amber"></cite> and stops before developing an argument. Mostly <b>vague statements</b> <cite data-cite="2" data-type="amber"></cite> with <b>no explanation</b>. <cite data-cite="3" data-type="amber"></cite>',
                reasoning: 'Essay is severely incomplete with only vague statements that are not developed or explained. Cannot demonstrate understanding at this length.',
                highlights: {
                    1: [{ text: 'Sophocles demonstrates through the use of the chorus, how boosting ones confidence usually fulfils ones ego leading to hubris.', type: 'amber', comment: 'Only body paragraph - barely started' }],
                    2: [{ text: 'Exceeding your limits of power leads to hubris. Not knowing who yeilds the true power leads to ones fate. Ones fate shows they have no power.', type: 'amber', comment: 'Vague statements without explanation' }],
                    3: [{ text: '"Oh Oedipus, king of the Land, our greatest power!"', type: 'amber', comment: 'Quote from question - no explanation of its significance' }]
                }
            },
            feedback: [
                {
                    title: "Coherent response to the topic",
                    content: ` - <span class="citation-text-green">Good identification of key concepts (power, hubris, fate, Gods)</span>, <span class="citation-text-amber">but need to develop these into full paragraphs that explore HOW Sophocles shows the limits of power</span> <cite data-cite="1" data-type="green"></cite><cite data-cite="1" data-type="amber"></cite>
 - <cite data-cite="2" data-type="amber">Essay is incomplete - you need at least 2-3 full body paragraphs to answer a "How does" question</cite>`
                },
                {
                    title: "Understanding of the text",
                    content: ` - <span class="citation-text-green">Good to mention the chorus</span>, <span class="citation-text-amber">but you need to show who said the quote (the Priest) and explain how it demonstrates the limits of power</span> <cite data-cite="3" data-type="green"></cite><cite data-cite="3" data-type="amber"></cite>
 - <cite data-cite="4" data-type="amber">Bring in your own quotes from the text - not just the one given in the question</cite>`
                },
                {
                    title: "Fluent expression",
                    content: ` - <cite data-cite="5" data-type="amber">Check your cause→effect logic - some statements read backwards or unclear</cite>
 - <cite data-cite="6" data-type="amber">Fix spelling ("yeilds" → yields)</cite>`
                },
                {
                    title: "Next Steps",
                    content: `You need to write a complete essay with full body paragraphs. Did you run out of time, or were you unsure what to write? If time was the issue, let's talk about time management. If it was content, try brainstorming: what moments in the play show Oedipus' power being limited?`
                }
            ],
            highlights: {
                1: [
                    { text: 'power', type: 'green', comment: 'Key concept' },
                    { text: 'hubris', type: 'green', comment: 'Key concept' },
                    { text: 'fate', type: 'green', comment: 'Key concept' },
                    { text: 'Gods', type: 'green', comment: 'Key concept - good to include divine power' },
                    { text: 'Sophocles demonstrates through the use of the chorus, how boosting ones confidence usually fulfils ones ego leading to hubris.', type: 'amber', comment: 'This starts a body paragraph but doesn\'t develop it - need evidence and explanation' }
                ],
                2: [
                    { text: 'Sophocles demonstrates through the use of the chorus, how boosting ones confidence usually fulfils ones ego leading to hubris. "Oh Oedipus, king of the Land, our greatest power!" As a king during ancient athenian times, Oedipus showed how the king had power over his people, but the Omnipower of the Gods was still at the highest regard. This was shown as irrelevant to Oedipus as he believed that he himself had power like the Gods due to his hubris.', type: 'amber', comment: 'Only body paragraph - very underdeveloped. Where are the other paragraphs?' }
                ],
                3: [
                    { text: 'through the use of the chorus', type: 'green', comment: 'Good to reference chorus' },
                    { text: '"Oh Oedipus, king of the Land, our greatest power!"', type: 'amber', comment: 'This is said by the Priest, not the chorus - and you need to explain HOW this shows limits of power' }
                ],
                4: [
                    { text: '"Oh Oedipus, king of the Land, our greatest power!"', type: 'amber', comment: 'Quote from question - bring in your OWN quotes to show understanding' }
                ],
                5: [
                    { text: 'Exceeding your limits of power leads to hubris', type: 'amber', comment: 'Backwards - hubris leads to exceeding limits, not the other way around' },
                    { text: 'Not knowing who yeilds the true power leads to ones fate', type: 'amber', comment: 'Confusing - what do you mean by this?' },
                    { text: 'Ones fate shows they have no power', type: 'amber', comment: 'Too absolute - can be argued more precisely' },
                    { text: 'boosting ones confidence usually fulfils ones ego leading to hubris', type: 'amber', comment: 'Clunky - try: "Oedipus\' excessive pride (hubris) blinds him to the limits of his power"' }
                ],
                6: [
                    { text: 'yeilds', type: 'amber', comment: '*yields' }
                ]
            }
        }
    },
    
    example22: {
        question: '"Survival is insufficient." To what extent does Station Eleven suggest that art and memory are essential to human survival?',
        text: `In a world shaped by crisis, the search for meaning becomes essential to the human experience. Emily St. John Mandel post-apocalyptic 'Station Eleven' examines the desired need for purpose in life. Mandel argues that true meaning in life comes not from survival alone, but art, memory, and human connection which provide purpose and healing. In the face of adversity, art serves as a lifeline, helping individuals process their experiences, and find peace amidst chaos. By overlooking the significance of everyday moments, we risk losing them, left only with the bittersweet memory of what we once took for granted. Superficial connections reveal that only true authentic relationships provide true fulfillment, offering purpose and meaning beyond mere survival.

Through this, Mandel positions his audience to view art not merely as aesthetic indulgence but moral infrastructure. The connective tissue that calls civilization to regain its humanity. Mandel portrays how art supplies both solace and ethical orientation, making it a central mechanism through which characters reconstruct identity and moral purpose after collapse. The Travelling Symphony's Creed- "Survival is insufficient" operates as a syncretic and rhetorical hinge. It's blunt, declarative form, with stark, sharp words in sequence, makes it feel like a law rather than a Sentiment, pushing readers to accept art as Normative as opposed to Optimal. Mandel amplifies this with active Verbs; performers "ignite" Community warmth, a Choice which animates theatre as an agent in place of Ornaments. The verbs are doer verbs from people, rekindling empathy and purpose. Mirroring DR Eleven comics function metaphorically, Kirsten "clings" to them - a loaded verb that literalises art as a tactical Survival Strategy - the comics undergo motifs mirror the emotional Submergence of: The Characters, creepy nostalgia, analygy and symbolic echo. When Mirand declares "I expect nothing," the tense, self-paced sentence uses Periphrasis and Finality to transform personal creation into Ethical testimony. The phrases staccato rhythm denotes regret and commands regular aligning with creative agency. Mandel's repetition of artistic motifs across timelines - Artless copy, Miranda's drawings, the Tragedy Symphonys plays - is itself a formal device. By recycling motifs and placing them in different Narrative registers, she uses repetition to persuade readers that Cultural Expression endures beyond technology, making a value claim about what society should prioritise in reconstruction. Ultimately, Mandel examines the pulse of art, illuminating the detrimental effect it has on individuals lives, ensuring the critical importance of showing it through our lives.

Mandel shuns memory as both salvific and corrosive, using juxtaposition, semantic shift, and structural fragmentation to make readers feel the mental state of remembrance. Clark's earlier life is dismissed as "a bouquet of corporate clichés" an ironic metaphor which fuses tenderness and vulgarity. "Bouquet" usually connotes intimacy, but pairing it with "corporate clichés" creates antithesis which indicts a pre-collapse value system. Years later, the lexical field returns in the more tender, "a bouquet of tiger lilies" and the reparsed "bouquet" signals deliberate semantic reduction- a shift from emptiness to authenticity that guides readers ethical recalibration. The aphoristic line "The more you remember, the more you've lost" functions as paradox; its taut synecdoche focuses readers into cognitive dissonance and induces memory to feel double edged- comforting yes, corrupting. Nondels Catalogue tapestry in the Museum of Civilization - listing 'red stiletto heels' & an 'iphone' & a 'Sam globe' in clipped, paratactic sequence - strips these objects of their former glamour and reassigns insignia to the mundane. The blunt listing words to confer sacredness on objects that were once disposable. Nondel thus implies loss sharpens perception- that only a retrospect to the ordinary fragments of life reveal their quieter significance. By inviting readers to view these objects through Clark's reveres laws, Mendel reframes consumer detritus into Ethical artefact. Promptly recognising the meaning is Constructed through meaning itself. Crucially, Mendels non-linear form is not stylistic circumstance but humanistic enactment. The fractured timeline invites readers to perform the act of remembering themselves, thereby aligning us with the survivors labour of salvaging meaning from ordinary memories. By this light, Mendel expertly demonstrates the overarching purpose of connection not conquer within Survival. Here, allowing human survival to flourish in times of despair.

Mandel develops the moral necessity of authentic connection by contrasting performative pre-collapse intimacy with post-collapse practices of care and her careful diction pushes readers to judge the difference. To expose the hollowness of Arthur's public charm, Mundy frames him within an exhibitive scene of affection. Arthur "inge" - "cary a small by" while "bared up at his feetes fale" while Arthur "Smiled at the camera" is tightly controlled language. The juxtaposition of spontaneous joy with the instrumental "smiled at the camera" creates irony. Mundy's choice of the prepositional phrase "as the camera" distances Arthur emotionally, inviting reader scepticism toward medieval intimacy. Observing the contrived elegance of Arthur's dinner party, Mundy remarks thus the dinner lungs like a divan" flusters life into display through metaphor, and The hub "lungs" encages readers & to adept her detailed vantage point. This distance expresses artifice. The noun "friendlessness," Stark and clinical, compressing complex emotional deficit into a single industry term; impelling speculation that loneliness is a civic problem rather than a private falling. After The collapse, verbs of mortality dominate The text: The Travelling symphony "performs", "travels" and "rescues". Jeans evolution is charted through verbs of Service and cure, as he moves from paper-pusher to healer, articulating the idea ethical life is enacted, through Service. By alligning diction - spectacle verbs versus cure verbs - with Mendl consequence, Mendl positions her audience to value empathy and communal obligation compared to fame and technology void comforts. In Say So, Mandel formulates the ideology of draft human connection which stems from The acts of memory and art. Ideally, successful contriving the fact of art and memes essence & human survival

Ultimately Mandel explores the concepts of art and go and merry while attributing them towards The Backbone of establishing human connection. Which in turn, fuels The basis of a meaningful human experience.`,
        
        styleA: {
            feedback: [
                {
                    title: "What's working",
                    content: `You're <cite data-cite="1" data-type="green">using highly advanced vocabulary</cite> which really adds a "wow" factor to your writing. You're <cite data-cite="2" data-type="green">weaving in evidence really well (many per paragraph, including single-word quotes)</cite>, bringing up <cite data-cite="3" data-type="green">sophisticated ideas (e.g. paradox)</cite>, and <cite data-cite="4" data-type="green">framing analysis through authorial intent</cite>.`
                },
                {
                    title: "Focus on the question's key terms",
                    subtitle: "To improve",
                    content: `<cite data-cite="5" data-type="amber">"To what extent" requires you to present arguments for and against. Your first 2 paragraphs focus only on arguing that art and memory *are* essential, and your third paragraph lacks connection to "art", "memory" or "survival".</cite> Make sure to first write an essay plan which sticks to the question, and make your 3rd paragraph a counterargument for "To what extent" questions.`
                },
                {
                    title: "Work in more macro-level argument",
                    subtitle: null,
                    content: `Your paragraphs should contain a balance of macroanalysis and microanalysis, all of which is clearly/explicitly related to answering the question. <cite data-cite="6" data-type="amber">Your microanalysis (specific word choices by the author) is very strong and shows great text understanding</cite>, however, you don't incorporate any macro or thematic analysis, and often <cite data-cite="7" data-type="amber">the connection between your evidence and the question is unclear; you make a forced link at the end of paragraphs, not throughout</cite>. A larger focus on key terms and macro analysis (themes, characterisation, etc.) would likely solve this.`
                },
                {
                    title: "Less is more",
                    subtitle: null,
                    content: `Your vocabulary (the words you have) is extremely advanced, however your diction (how you use the words) needs work. <cite data-cite="8" data-type="amber">You compile compound sentence after compound sentence, and often pack in many advanced words as you can, which actually ends up obscuring your point and confusing the reader.</cite> Pair it back a little, use more simple sentences, start with a clear "what am I trying to say?" and ensure you're deploying your advanced vocabulary only where it can *enhance* meaning, not just being advanced for the sake of it.`
                }
            ],
            highlights: {
                1: [
                    { text: 'aesthetic indulgence', type: 'green', comment: null },
                    { text: 'moral infrastructure', type: 'green', comment: null },
                    { text: 'salvific and corrosive', type: 'green', comment: null },
                    { text: 'semantic reduction', type: 'green', comment: null },
                    { text: 'cognitive dissonance', type: 'green', comment: null },
                    { text: 'paratactic sequence', type: 'green', comment: null }
                ],
                2: [
                    { text: '"Survival is insufficient"', type: 'green', comment: null },
                    { text: '"ignite"', type: 'green', comment: null },
                    { text: '"clings"', type: 'green', comment: null },
                    { text: '"I expect nothing,"', type: 'green', comment: null },
                    { text: '"a bouquet of corporate clichés"', type: 'green', comment: null },
                    { text: '"a bouquet of tiger lilies"', type: 'green', comment: null },
                    { text: '"The more you remember, the more you\'ve lost"', type: 'green', comment: null },
                    { text: '"smiled at the camera"', type: 'green', comment: null },
                    { text: '"performs", "travels" and "rescues"', type: 'green', comment: null }
                ],
                3: [
                    { text: 'functions as paradox', type: 'green', comment: 'Paradox identified' },
                    { text: 'creates antithesis', type: 'green', comment: 'Antithesis' },
                    { text: 'creates irony', type: 'green', comment: 'Irony' },
                    { text: 'juxtaposition', type: 'green', comment: 'Juxtaposition' }
                ],
                4: [
                    { text: 'Mandel positions his audience to view art not merely as aesthetic indulgence but moral infrastructure', type: 'green', comment: null },
                    { text: 'Mandel portrays how art supplies both solace and ethical orientation', type: 'green', comment: null },
                    { text: 'pushing readers to accept art as Normative', type: 'green', comment: null },
                    { text: 'Mendel reframes consumer detritus into Ethical artefact', type: 'green', comment: null }
                ],
                5: [
                    { text: 'Mandel develops the moral necessity of authentic connection by contrasting performative pre-collapse intimacy with post-collapse practices of care and her careful diction pushes readers to judge the difference.', type: 'amber', comment: 'Paragraph 3: where\'s "art", "memory" or "survival"?' }
                ],
                6: [
                    { text: 'It\'s blunt, declarative form, with stark, sharp words in sequence', type: 'amber', comment: 'Microanalysis: word choice' },
                    { text: 'a loaded verb that literalises art as a tactical Survival Strategy', type: 'amber', comment: 'Microanalysis: single verb' },
                    { text: 'The phrases staccato rhythm denotes regret', type: 'amber', comment: 'Microanalysis: rhythm' },
                    { text: '"Bouquet" usually connotes intimacy, but pairing it with "corporate clichés" creates antithesis', type: 'amber', comment: 'Microanalysis: word pairing' }
                ],
                7: [
                    { text: 'Ultimately, Mandel examines the pulse of art, illuminating the detrimental effect it has on individuals lives, ensuring the critical importance of showing it through our lives.', type: 'amber', comment: 'Unclear - what are you trying to say?' },
                    { text: 'By this light, Mendel expertly demonstrates the overarching purpose of connection not conquer within Survival.', type: 'amber', comment: 'Forced link to question at end' }
                ],
                8: [
                    { text: 'The Travelling Symphony\'s Creed- "Survival is insufficient" operates as a syncretic and rhetorical hinge. It\'s blunt, declarative form, with stark, sharp words in sequence, makes it feel like a law rather than a Sentiment, pushing readers to accept art as Normative as opposed to Optimal.', type: 'amber', comment: 'Try: "The Symphony\'s creed \'Survival is insufficient\' uses stark, declarative language to elevate art from optional to essential."' },
                    { text: 'Nondels Catalogue tapestry in the Museum of Civilization - listing \'red stiletto heels\' & an \'iphone\' & a \'Sam globe\' in clipped, paratactic sequence - strips these objects of their former glamour and reassigns insignia to the mundane.', type: 'amber', comment: 'Try: "The Museum\'s catalogue lists everyday objects like \'red stilettos\' and \'iphones\', transforming disposable items into sacred artifacts."' }
                ]
            }
        },
        
        styleB: {
            justification: {
                grade: 8,
                text: '<b>Highly sophisticated</b> <cite data-cite="1" data-type="green"></cite> language analysis and <b>ambitious conceptual thinking</b>. <cite data-cite="2" data-type="green"></cite> <b>Clarity</b> <cite data-cite="3" data-type="amber"></cite> and <b>task focus</b> <cite data-cite="4" data-type="amber"></cite> are inconsistent.',
                reasoning: 'Impressive vocabulary and analytical sophistication demonstrate high-level understanding. Inconsistent clarity and occasional drift from task focus prevent full marks.',
                highlights: {
                    1: [{ text: 'salvific', type: 'green', comment: 'Highly sophisticated vocabulary' }, { text: 'paratactic', type: 'green', comment: 'Advanced terminology' }, { text: 'semantic reduction', type: 'green', comment: 'Sophisticated language analysis' }],
                    2: [{ text: 'functions as paradox', type: 'green', comment: 'Ambitious conceptual thinking' }, { text: 'creates antithesis which indicts a pre-collapse value system', type: 'green', comment: 'Complex conceptual work' }],
                    3: [{ text: 'By alligning diction - spectacle verbs versus cure verbs - with Mendl consequence, Mendl positions her audience to value empathy and communal obligation compared to fame and technology void comforts.', type: 'amber', comment: 'Clarity is inconsistent - meaning obscured' }],
                    4: [{ text: 'Mandel develops the moral necessity of authentic connection', type: 'amber', comment: 'Task focus drifts from "art and memory" to "connection"' }]
                }
            },
            feedback: [
                {
                    title: "Coherent response to the topic",
                    content: ` - <span class="citation-text-green">Good introduction that mentions the key terms</span>, <span class="citation-text-amber">but "To what extent" requires you to state a clear stance and show it's not black-and-white - you only argue that art and memory ARE essential, with no counterargument</span> <cite data-cite="1" data-type="green"></cite><cite data-cite="1" data-type="amber"></cite>
 - <span class="citation-text-green">Strong thematic focus in first two paragraphs</span>, <span class="citation-text-amber">but third paragraph doesn't connect to "art", "memory" or "survival" - keep the question's key terms at the centre of every paragraph</span> <cite data-cite="2" data-type="green"></cite><cite data-cite="2" data-type="amber"></cite>`
                },
                {
                    title: "Understanding of the text",
                    content: ` - <span class="citation-text-green">Excellent grasp of sophisticated literary concepts (paradox, antithesis, juxtaposition)</span>, <span class="citation-text-amber">but balance microanalysis with macroanalysis - you focus heavily on individual word choices without stepping back to themes or structure</span> <cite data-cite="3" data-type="green"></cite><cite data-cite="3" data-type="amber"></cite>
 - <span class="citation-text-green">Strong understanding of authorial intent and positioning</span>, <span class="citation-text-amber">but make the connection to the question explicit THROUGHOUT paragraphs, not just as a forced link at the end</span> <cite data-cite="4" data-type="green"></cite><cite data-cite="4" data-type="amber"></cite>
 - <span class="citation-text-green">Great use of quotes including single-word quotes</span>, <span class="citation-text-amber">but always follow up by explaining how each quote relates to "art", "memory", or "survival"</span> <cite data-cite="5" data-type="green"></cite><cite data-cite="5" data-type="amber"></cite>`
                },
                {
                    title: "Fluent expression",
                    content: ` - <span class="citation-text-green">Highly advanced vocabulary (salvific, paratactic, synecdoche)</span>, <span class="citation-text-amber">but packing too many advanced words into compound sentences obscures your point</span> <cite data-cite="6" data-type="green"></cite><cite data-cite="6" data-type="amber"></cite>
 - <cite data-cite="7" data-type="amber">Some sentences are unclear - ask yourself "what am I trying to say?" and simplify</cite>`
                },
                {
                    title: "Next Steps",
                    content: `Your vocabulary and microanalysis skills are impressive - now focus on clarity and structure. For your next essay, try: (1) Write an essay plan FIRST that addresses both sides of "to what extent", (2) Start each paragraph with a clear topic sentence tied to the question, (3) Use simpler sentences and only deploy advanced vocabulary where it genuinely enhances meaning. What would a counterargument look like for this question - can art and memory sometimes HINDER survival?`
                }
            ],
            highlights: {
                1: [
                    { text: 'Mandel argues that true meaning in life comes not from survival alone, but art, memory, and human connection', type: 'green', comment: 'Good - mentions key terms' },
                    { text: 'art serves as a lifeline', type: 'amber', comment: 'Only arguing YES' },
                    { text: 'Mandel positions his audience to view art not merely as aesthetic indulgence but moral infrastructure', type: 'amber', comment: 'Paragraph 1: arguing YES - where\'s the counterargument?' },
                    { text: 'Mandel shuns memory as both salvific and corrosive', type: 'amber', comment: 'Paragraph 2: arguing YES - where\'s your counterargument paragraph?' }
                ],
                2: [
                    { text: 'Through this, Mandel positions his audience to view art', type: 'green', comment: 'Good focus on art in paragraph 1' },
                    { text: 'Mandel shuns memory as both salvific and corrosive', type: 'green', comment: 'Good focus on memory in paragraph 2' },
                    { text: 'Mandel develops the moral necessity of authentic connection by contrasting performative pre-collapse intimacy with post-collapse practices of care', type: 'amber', comment: 'Paragraph 3: where are "art", "memory" or "survival"?' },
                    { text: 'By alligning diction - spectacle verbs versus cure verbs - with Mendl consequence, Mendl positions her audience to value empathy and communal obligation compared to fame and technology void comforts.', type: 'amber', comment: 'Interesting analysis, but how does this answer the question?' }
                ],
                3: [
                    { text: 'functions as paradox', type: 'green', comment: 'Sophisticated concept' },
                    { text: 'creates antithesis', type: 'green', comment: 'Good technique identification' },
                    { text: 'juxtaposition', type: 'green', comment: null },
                    { text: 'semantic shift', type: 'green', comment: null },
                    { text: 'It\'s blunt, declarative form, with stark, sharp words in sequence', type: 'amber', comment: 'Microanalysis - good, but where\'s the macro?' },
                    { text: 'The phrases staccato rhythm denotes regret', type: 'amber', comment: 'More microanalysis - balance with theme/structure analysis' }
                ],
                4: [
                    { text: 'Mandel positions his audience to view art', type: 'green', comment: 'Good authorial intent framing' },
                    { text: 'pushing readers to accept art as Normative', type: 'green', comment: null },
                    { text: 'Ultimately, Mandel examines the pulse of art, illuminating the detrimental effect it has on individuals lives, ensuring the critical importance of showing it through our lives.', type: 'amber', comment: 'Unclear and contradictory - "detrimental" doesn\'t match your argument' },
                    { text: 'By this light, Mendel expertly demonstrates the overarching purpose of connection not conquer within Survival.', type: 'amber', comment: 'Forced link at paragraph end - tie to question throughout' }
                ],
                5: [
                    { text: '"Survival is insufficient"', type: 'green', comment: 'Key quote from title' },
                    { text: '"ignite"', type: 'green', comment: 'Good single-word quote' },
                    { text: '"clings"', type: 'green', comment: null },
                    { text: '"a bouquet of corporate clichés"', type: 'green', comment: null },
                    { text: '"The more you remember, the more you\'ve lost"', type: 'green', comment: null },
                    { text: '"smiled at the camera"', type: 'amber', comment: 'Good quote, but how does this relate to art/memory/survival?' }
                ],
                6: [
                    { text: 'aesthetic indulgence', type: 'green', comment: 'Sophisticated vocabulary' },
                    { text: 'salvific and corrosive', type: 'green', comment: null },
                    { text: 'cognitive dissonance', type: 'green', comment: null },
                    { text: 'The Travelling Symphony\'s Creed- "Survival is insufficient" operates as a syncretic and rhetorical hinge. It\'s blunt, declarative form, with stark, sharp words in sequence, makes it feel like a law rather than a Sentiment, pushing readers to accept art as Normative as opposed to Optimal.', type: 'amber', comment: 'Over-packed - try: "The Symphony\'s creed uses stark, declarative language to elevate art from optional to essential"' },
                    { text: 'Nondels Catalogue tapestry in the Museum of Civilization - listing \'red stiletto heels\' & an \'iphone\' & a \'Sam globe\' in clipped, paratactic sequence - strips these objects of their former glamour and reassigns insignia to the mundane.', type: 'amber', comment: 'Too complex - simplify for clarity' }
                ],
                7: [
                    { text: 'Ultimately, Mandel examines the pulse of art, illuminating the detrimental effect it has on individuals lives, ensuring the critical importance of showing it through our lives.', type: 'amber', comment: 'What does "detrimental effect" mean here? This contradicts your argument' },
                    { text: 'Ultimately Mandel explores the concepts of art and go and merry while attributing them towards The Backbone of establishing human connection.', type: 'amber', comment: 'Garbled - what are you trying to say?' },
                    { text: 'syncretic and rhetorical hinge', type: 'amber', comment: 'Does this enhance meaning or just sound impressive?' },
                    { text: 'Normative as opposed to Optimal', type: 'amber', comment: 'Unclear distinction - simplify' }
                ]
            }
        }
    },
    
    example95: {
        question: "In Medea, betrayal drives both destruction and justice. Discuss",
        text: `In the play "Medea", Greek writer Euripides the audience of his time to reflect on how betrayal drives both destruction and Justice. Medea is a play written in 431BC in Ancient greek times and follows the story of Jason and the argonauts. Medea who is married to her husband Jason, They had to flee her home to corinth after. betraying her Father and Killing her brother. When Medea no longer holds any value to Jason, he betrays her and marry's Glauche the princess of Corinth and daughter of King Creon. This betrayal sends Medea to seek revenye as it drives her to get her Justice, which she believes is deserved. no matter what it takes.

Euripides positions the audience to side with Medea following Jasons betrayal even in an era where men were in charge and womens expectations were to submit. Euripides does this in the prologue by using the nurse to describe Medeas grief "...like a cloud ready to ignite into a great flame", which uses writing techniques as such as similes and foreshadowing to build imagery of a growing cloud which represents her grief and the destruction that will come once it ignites into a great flame. Euripides does this to share the emotions of grief and how emotion can be so damaging to someone especially after the betrayal of her husband who she loves so dearly. Euripides uses the chorus to speak directly to the audience in order to influence the way they see and understand the play. He uses the chorus to describe how "revenge is a bottomless well", he uses this metaphor to describe it as limitless or infinite. Whatever goes in may never come out and that is why it is so destructive.

Euripides Further expands on how medea emotion has grown and influenced the decisions she takes. Her emotion has taken over as she says that "Passion is master of my reason", Euripides gives power to her emotion by using personification with passion as her influence for reason. Euripides does this as in greek times of 431 BC Philosophers would often talk about the role of Logos and ethos. Euripides may have done this to spark debate or controversy about the play. Euripides has influenced the audience to side with medea to seek revenge after her betrayal, but her drive leads her to destruction as even she would go as far as to say she will "make corpses of my children". This use of shocking imagery and cruelty makes the audience feel discomfort as the role of a mother is to be loving not destruction. Medea goes on Further to say "Oh what a cruel curse motherhood is!" The emotional paradox Euripides uses attempts to create further discomfort as motherhood should have been seen as a blessing and not a curse.

In Ancient greek times exile would lead to losing everything, a loss so great that it was so highly feared. When Creon tells Medea she is exiled She fools him into letting her stay a day longer, Medea does this as her plan her revenge is ready and her plan for Justice is underway. She asks the audience "Do you think I would of fawned him had I not had a cunning plan in mind", Euripides uses dramatic irony and a rhetorical question to make the audience realise that manipulative tactics are lending her closer to her destructive revenge. Euripides uses the influence of Gods as plays were written for the Gods. Euripides plays with the role of Justice as he writes in the play that "the Gods know who is guilty", he does this to influence the audience as they will side with the divine authority.

Euripides has prompted The audience to side with medea following the betrayal of her one and only love, but expands on how it drives the destruction and justice in the play through the murder of her kids and princess glauche all in the name of revenge. She believes was right and just was influenced by her passion which was driven by Her Husbands betrayal.`,
        
        styleA: {
            feedback: [
                {
                    title: "What's working",
                    content: `You're <cite data-cite="1" data-type="green">weaving in 2 pieces of textual evidence per paragraph</cite> which is great <cite data-cite="2" data-type="green">(particularly using the chorus!)</cite>, while also <cite data-cite="3" data-type="green">commenting on Euripides' intent given the play's context (audience values, logos, ethos)</cite>. Keep this up!`
                },
                {
                    title: "Focus on the question",
                    subtitle: "To improve",
                    content: `<cite data-cite="4" data-type="amber">Most of what you've written is quite unrelated to the question.</cite> Highlight the key terms of the question (betrayal, destruction, justice) and ensure those are the main focus for your essay. Highlight the command term so you know what to do (e.g. "Discuss" = arguments for and against). Then plan your approach. Try BP1: betrayal drives destruction, BP2: betrayal drives justice, BP3: other factors (not betrayal) driving destruction/justice.`
                },
                {
                    title: "Practice stronger introductions",
                    subtitle: null,
                    content: `An introduction should give some brief context (1 sentence max), name a contention (e.g. betrayal versus other factors), and outline what you're going to say in your paragraphs (use the exact key terms of the question). <cite data-cite="5" data-type="amber">You've largely just summarised the plot in your introduction.</cite> Practice first writing up an essay plan which tackles the question's key terms, then writing an introduction which ticks these boxes.`
                }
            ],
            highlights: {
                1: [
                    { text: '"...like a cloud ready to ignite into a great flame"', type: 'green', comment: 'Good quote' },
                    { text: '"revenge is a bottomless well"', type: 'green', comment: 'Good quote' }
                ],
                2: [
                    { text: 'Euripides uses the chorus to speak directly to the audience in order to influence the way they see and understand the play. He uses the chorus to describe how "revenge is a bottomless well", he uses this metaphor to describe it as limitless or infinite.', type: 'green', comment: 'Great use of chorus' }
                ],
                3: [
                    { text: 'Euripides positions the audience to side with Medea following Jasons betrayal even in an era where men were in charge and womens expectations were to submit.', type: 'green', comment: 'Context: audience values' },
                    { text: 'Euripides does this as in greek times of 431 BC Philosophers would often talk about the role of Logos and ethos.', type: 'green', comment: 'Context: logos and ethos' }
                ],
                4: [
                    { text: 'Euripides positions the audience to side with Medea following Jasons betrayal even in an era where men were in charge and womens expectations were to submit.', type: 'amber', comment: 'Topic sentence: audience positioning. Where\'s the link to betrayal/destruction/justice?' },
                    { text: 'Euripides Further expands on how medea emotion has grown and influenced the decisions she takes.', type: 'amber', comment: 'Topic sentence: emotion\'s influence. Where\'s the link?' },
                    { text: 'In Ancient greek times exile would lead to losing everything, a loss so great that it was so highly feared.', type: 'amber', comment: 'Topic sentence: exile context. Where\'s the link?' },
                    { text: 'Euripides has prompted The audience to side with medea following the betrayal of her one and only love', type: 'amber', comment: 'Conclusion: audience positioning. Where\'s the link?' }
                ],
                5: [
                    { text: 'In the play "Medea", Greek writer Euripides the audience of his time to reflect on how betrayal drives both destruction and Justice. Medea is a play written in 431BC in Ancient greek times and follows the story of Jason and the argonauts. Medea who is married to her husband Jason, They had to flee her home to corinth after. betraying her Father and Killing her brother. When Medea no longer holds any value to Jason, he betrays her and marry\'s Glauche the princess of Corinth and daughter of King Creon. This betrayal sends Medea to seek revenye as it drives her to get her Justice, which she believes is deserved. no matter what it takes.', type: 'amber', comment: 'Introduction is plot summary - needs contention and paragraph outline' }
                ]
            }
        },
        
        styleB: {
            justification: {
                grade: 5,
                text: 'Uses <b>evidence</b> <cite data-cite="1" data-type="green"></cite> and <b>technique language</b> <cite data-cite="2" data-type="green"></cite> with clear effort. <b>Task focus drifts</b> <cite data-cite="3" data-type="amber"></cite> and the <b>causal argument is not consistently maintained</b>. <cite data-cite="4" data-type="amber"></cite>',
                reasoning: 'Shows effort with evidence and technique identification, but loses focus on the key terms and doesn\'t maintain a clear causal argument throughout.',
                highlights: {
                    1: [{ text: '"...like a cloud ready to ignite into a great flame"', type: 'green', comment: 'Good evidence use' }, { text: '"revenge is a bottomless well"', type: 'green', comment: 'Multiple quotes included' }],
                    2: [{ text: 'uses writing techniques as such as similes and foreshadowing', type: 'green', comment: 'Technique language used' }, { text: 'he uses this metaphor', type: 'green', comment: 'Identifies techniques' }],
                    3: [{ text: 'Euripides positions the audience to side with Medea following Jasons betrayal even in an era where men were in charge and womens expectations were to submit.', type: 'amber', comment: 'Task focus drifts - where\'s betrayal→destruction/justice?' }],
                    4: [{ text: 'Euripides Further expands on how medea emotion has grown and influenced the decisions she takes.', type: 'amber', comment: 'Causal argument not maintained - emotion, not betrayal driving destruction' }]
                }
            },
            feedback: [
                {
                    title: "Coherent response to the topic",
                    content: ` - <span class="citation-text-green">Good attempt to address multiple aspects of Medea's story</span>, <span class="citation-text-amber">but topic sentences don't link explicitly to "betrayal", "destruction", or "justice" - each paragraph should directly tackle these key terms</span> <cite data-cite="1" data-type="green"></cite><cite data-cite="1" data-type="amber"></cite>
 - <span class="citation-text-green">Good to include discussion of context (audience values, logos/ethos)</span>, <span class="citation-text-amber">but this shouldn't replace direct engagement with the question - tie context to the key terms</span> <cite data-cite="2" data-type="green"></cite><cite data-cite="2" data-type="amber"></cite>`
                },
                {
                    title: "Understanding of the text",
                    content: ` - <span class="citation-text-green">Good to use the nurse as evidence</span>, <span class="citation-text-amber">but the chorus reference feels thrown in without an actual quote or tangible connection to the question</span> <cite data-cite="3" data-type="green"></cite><cite data-cite="3" data-type="amber"></cite>
 - <span class="citation-text-green">Good weaving of 2+ quotes per paragraph with technique identification</span>, <span class="citation-text-amber">but always tie technique analysis back to how it shows betrayal driving destruction OR justice</span> <cite data-cite="4" data-type="green"></cite><cite data-cite="4" data-type="amber"></cite>`
                },
                {
                    title: "Fluent expression",
                    content: ` - <cite data-cite="5" data-type="amber">Introduction is mostly plot summary - limit context to 1 sentence, then state your contention and outline your paragraphs</cite>
 - <cite data-cite="6" data-type="amber">Fix spelling and grammar errors throughout</cite>`
                },
                {
                    title: "Next Steps",
                    content: `Your quotes and technique analysis are strong - now focus on structuring your essay around the question's key terms. Before writing, highlight "betrayal", "destruction", "justice" and "Discuss" in the question. Plan paragraphs that directly tackle each term. How would you structure an essay that addresses betrayal→destruction in one paragraph and betrayal→justice in another?`
                }
            ],
            highlights: {
                1: [
                    { text: 'Euripides positions the audience to side with Medea', type: 'green', comment: 'Good focus on Euripides\' intent' },
                    { text: 'Euripides positions the audience to side with Medea following Jasons betrayal even in an era where men were in charge and womens expectations were to submit.', type: 'amber', comment: 'Topic sentence about audience positioning - where\'s the link to "destruction" or "justice"?' },
                    { text: 'Euripides Further expands on how medea emotion has grown and influenced the decisions she takes.', type: 'amber', comment: 'Topic sentence about emotion - tie this to destruction/justice' },
                    { text: 'In Ancient greek times exile would lead to losing everything, a loss so great that it was so highly feared.', type: 'amber', comment: 'Context about exile - how does this relate to betrayal→destruction/justice?' }
                ],
                2: [
                    { text: 'Euripides positions the audience to side with Medea following Jasons betrayal even in an era where men were in charge and womens expectations were to submit.', type: 'green', comment: 'Good context' },
                    { text: 'Euripides does this as in greek times of 431 BC Philosophers would often talk about the role of Logos and ethos.', type: 'green', comment: 'Good philosophical context' },
                    { text: 'in an era where men were in charge and womens expectations were to submit', type: 'amber', comment: 'Interesting context, but how does this relate to betrayal/destruction/justice?' }
                ],
                3: [
                    { text: 'using the nurse to describe Medeas grief', type: 'green', comment: 'Good to include nurse with quote' },
                    { text: 'Euripides uses the chorus to speak directly to the audience in order to influence the way they see and understand the play.', type: 'amber', comment: 'Chorus mentioned but no quote or tangible link to question' }
                ],
                4: [
                    { text: '"...like a cloud ready to ignite into a great flame"', type: 'green', comment: 'Good quote with simile/foreshadowing' },
                    { text: '"Passion is master of my reason"', type: 'green', comment: 'Good quote - personification' },
                    { text: '"make corpses of my children"', type: 'green', comment: 'Powerful quote' },
                    { text: '"the Gods know who is guilty"', type: 'green', comment: 'Good quote about justice' },
                    { text: 'which uses writing techniques as such as similes and foreshadowing to build imagery', type: 'amber', comment: 'Good technique ID - now tie it to HOW this shows betrayal driving destruction' }
                ],
                5: [
                    { text: 'In the play "Medea", Greek writer Euripides the audience of his time to reflect on how betrayal drives both destruction and Justice. Medea is a play written in 431BC in Ancient greek times and follows the story of Jason and the argonauts. Medea who is married to her husband Jason, They had to flee her home to corinth after. betraying her Father and Killing her brother. When Medea no longer holds any value to Jason, he betrays her and marry\'s Glauche the princess of Corinth and daughter of King Creon.', type: 'amber', comment: 'Too much plot summary - limit to 1 sentence of context, then state your contention: "Euripides uses betrayal to drive both destruction and justice, revealing..."' }
                ],
                6: [
                    { text: 'revenye', type: 'amber', comment: '*revenge' },
                    { text: "marry's", type: 'amber', comment: '*marries' },
                    { text: 'would of', type: 'amber', comment: '*would have' },
                    { text: 'Greek writer Euripides the audience', type: 'amber', comment: 'Missing word - "prompts" or "invites"?' }
                ]
            }
        }
    },
    
    // Essay 14 - Marley
    example14: {
        question: "(Question not yet added)",
        text: "(Essay text not yet added)",
        styleB: {
            justification: {
                grade: 7,
                text: '<b>Strong conceptual understanding</b> with <b>consistent evidence use</b>. <b>Structure</b> and <b>construction analysis</b> are uneven.',
                reasoning: 'Strong conceptual understanding and evidence use demonstrate good grasp of the text. Uneven structure and construction analysis prevent reaching the top band.',
                highlights: {}
            },
            feedback: [],
            highlights: {}
        }
    },
    
    // Essay 30 - Sam Siciliano
    example30: {
        question: "(Question not yet added)",
        text: "(Essay text not yet added)",
        styleB: {
            justification: {
                grade: 3,
                text: 'Demonstrates <b>basic familiarity</b> with the text and prompt. Relies on <b>summary</b> with <b>weak quote integration</b> and <b>explanation</b>.',
                reasoning: 'Shows basic familiarity but relies too heavily on summary. Quote integration and explanation are weak.',
                highlights: {}
            },
            feedback: [],
            highlights: {}
        }
    },
    
    // Essay 41 - Sam
    example41: {
        question: "(Question not yet added)",
        text: "(Essay text not yet added)",
        styleB: {
            justification: {
                grade: 4,
                text: 'Shows <b>basic knowledge</b> and some <b>relevant evidence</b>. <b>Heavy recounting</b> and <b>weak analysis</b> keep it low.',
                reasoning: 'Basic knowledge and some evidence present, but heavy reliance on recounting and weak analysis limit the grade.',
                highlights: {}
            },
            feedback: [],
            highlights: {}
        }
    },
    
    // Essay 45 - Cooper
    example45: {
        question: "(Question not yet added)",
        text: "(Essay text not yet added)",
        styleB: {
            justification: {
                grade: 7,
                text: '<b>Strong task alignment</b> with <b>coherent argumentation</b> across the text. <b>Limited discussion of construction</b> keeps it from the top band.',
                reasoning: 'Strong task alignment and coherent argumentation, but limited discussion of construction techniques prevents reaching the highest band.',
                highlights: {}
            },
            feedback: [],
            highlights: {}
        }
    },
    
    // Essay 52 - Alani
    example52: {
        question: "(Question not yet added)",
        text: "(Essay text not yet added)",
        styleB: {
            justification: {
                grade: 5,
                text: '<b>Wide-ranging knowledge</b> and <b>frequent quotation use</b>. <b>Argument control is loose</b> and <b>analysis is often replaced by retelling</b>.',
                reasoning: 'Good knowledge and quotation use, but loose argument control and tendency to retell rather than analyse limit the grade.',
                highlights: {}
            },
            feedback: [],
            highlights: {}
        }
    },
    
    // Essay 61 - Massimo Momesso
    example61: {
        question: "(Question not yet added)",
        text: "(Essay text not yet added)",
        styleB: {
            justification: {
                grade: 3,
                text: 'Shows <b>basic topic awareness</b> and some <b>relevant knowledge</b>. <b>Unfinished</b>, <b>repetitive</b>, and <b>lacks clear analysis</b>.',
                reasoning: 'Basic topic awareness present but essay is unfinished and repetitive with no clear analysis.',
                highlights: {}
            },
            feedback: [],
            highlights: {}
        }
    },
    
    // Essay 69 - Will Sheridan
    example69: {
        question: "(Question not yet added)",
        text: "(Essay text not yet added)",
        styleB: {
            justification: {
                grade: 4,
                text: '<b>Clear structure</b> and a <b>coherent contention</b>. <b>Lacks real evidence</b> and stays mostly at <b>summary level</b>.',
                reasoning: 'Good structure and contention, but lacks substantive evidence and remains at summary level.',
                highlights: {}
            },
            feedback: [],
            highlights: {}
        }
    },
    
    // Essay 78 - Maneen
    example78: {
        question: "(Question not yet added)",
        text: "(Essay text not yet added)",
        styleB: {
            justification: {
                grade: 4,
                text: '<b>Complete response</b> with <b>relevant knowledge</b> and some <b>evidence</b>. Mostly <b>summary</b> with <b>limited argument development</b>.',
                reasoning: 'Complete response with relevant knowledge, but relies too heavily on summary with limited argument development.',
                highlights: {}
            },
            feedback: [],
            highlights: {}
        }
    },
    
    // Essay 83 - Lucas Constantinou
    example83: {
        question: "(Question not yet added)",
        text: "(Essay text not yet added)",
        styleB: {
            justification: {
                grade: 8,
                text: '<b>Sophisticated, concept-driven argument</b> with <b>strong control</b> and <b>evidence integration</b>. <b>Precision</b> and <b>structural control</b> are not fully sustained.',
                reasoning: 'Sophisticated concept-driven argument with strong control and evidence integration. Minor lapses in precision and structural control prevent full marks.',
                highlights: {}
            },
            feedback: [],
            highlights: {}
        }
    },
    
    // Essay 86 - Ethan
    example86: {
        question: "(Question not yet added)",
        text: "(Essay text not yet added)",
        styleB: {
            justification: {
                grade: 10,
                text: '<b>Sustained, precise response</b> fully aligned to the task. <b>Evidence</b> and <b>analysis</b> are consistently <b>controlled</b> and <b>purposeful</b>.',
                reasoning: 'Exemplary response with sustained precision, full task alignment, and consistently controlled and purposeful evidence and analysis.',
                highlights: {}
            },
            feedback: [],
            highlights: {}
        }
    }
};


