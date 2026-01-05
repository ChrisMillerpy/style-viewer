// Data structure for examples and feedback
const EXAMPLES_DATA = {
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
            feedback: [
                {
                    title: "Coherent response to the topic",
                    content: ` - <cite data-cite="1" data-type="green">Great focus on "Calmly and rationally" keywords throughout</cite>
 - <cite data-cite="2" data-type="green">Bringing up both unsuccessful (Oedipus) and successful (Tiresias) attempts is exactly right for "Do you agree" questions</cite>`
                },
                {
                    title: "Understanding of the text",
                    content: ` - <cite data-cite="3" data-type="amber">Show better understanding by naming the character</cite>`
                },
                {
                    title: "Evidence from the text",
                    content: ` - <cite data-cite="4" data-type="amber">Great that you've used a quote, but link your analysis to the question keywords "calmly and rationally"</cite>
 - <cite data-cite="5" data-type="amber">Try building up a quote bank - look for places where quotes would strengthen your argument</cite>`
                },
                {
                    title: "Fluent expression",
                    content: ` - <cite data-cite="6" data-type="amber">Watch for spelling mistakes (playwrite, pettelstool, deministes, desnt)</cite>
 - <cite data-cite="7" data-type="amber">A few of your points are a bit hard to follow, work on sentence structure</cite>`
                },
                {
                    title: "Overall",
                    content: ` - You need to write more! Did you run out of time?`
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
                    { text: 'the blind prophet', type: 'amber', comment: 'Tiresias' }
                ],
                4: [
                    { text: '"I solved the riddle no-one else could"', type: 'amber', comment: 'Good quote' },
                    { text: 'example of hubris because he places himself on a pettelstool to those who were unable to solve the riddle.', type: 'amber', comment: 'Need to link this to "calmly and rationally"' }
                ],
                5: [
                    { text: 'It is seen as irrational because he desnt seek to find information about the killer before letting his hubris take over and wanting to be he hero once again and ironically his irrational thinking leads to the curse being placed on himself.', type: 'amber', comment: 'Good place to include a quote' },
                    { text: 'the blind prophet is seen as a rational thinker when refusing to tell Oedipus about who the killer is in hopes he will make an impact on Oedipuses inability to see things rationally and acting out of support for the people not just himself', type: 'amber', comment: 'Could also use a quote' }
                ],
                6: [
                    { text: 'playwrite', type: 'amber', comment: '*playwright' },
                    { text: 'pettelstool', type: 'amber', comment: '*pedestal' },
                    { text: 'deministes', type: 'amber', comment: '*demonstrates' },
                    { text: 'desnt', type: 'amber', comment: "*doesn't" }
                ],
                7: [
                    { text: 'It is seen as irrational because he desnt seek to find information about the killer before letting his hubris take over and wanting to be he hero once again and ironically his irrational thinking leads to the curse being placed on himself.', type: 'amber', comment: 'Long sentence, try breaking this up' },
                    { text: 'the blind prophet is seen as a rational thinker when refusing to tell Oedipus about who the killer is in hopes he will make an impact on Oedipuses inability to see things rationally and acting out of support for the people not just himself', type: 'amber', comment: 'Another long sentence' }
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
            feedback: [
                {
                    title: "Coherent response to the topic",
                    content: ` - <cite data-cite="1" data-type="amber">Question asks about betrayal driving destruction AND justice, but focus is mostly on destruction</cite>
 - Each paragraph should link back to the question explicitly`
                },
                {
                    title: "Understanding of the text",
                    content: ` - <cite data-cite="2" data-type="green">Good understanding of how Euripides positions the audience</cite>
 - <cite data-cite="3" data-type="green">Strong grasp of the role of chorus and philosophical context</cite>`
                },
                {
                    title: "Evidence from the text",
                    content: ` - <cite data-cite="4" data-type="green">Excellent use of quotes throughout - "cloud ready to ignite", "bottomless well", "Passion is master of my reason"</cite>
 - <cite data-cite="5" data-type="green">Great unpacking of literary techniques: simile, foreshadowing, metaphor, personification, dramatic irony</cite>`
                },
                {
                    title: "Fluent expression",
                    content: ` - <cite data-cite="6" data-type="amber">Opening sentence is missing a verb - "Euripides [prompts] the audience"</cite>
 - <cite data-cite="7" data-type="amber">Several spelling/grammar errors throughout (would of → would have, revenye → revenge)</cite>`
                },
                {
                    title: "Overall",
                    content: ` - Strong literary analysis skills, but need to tie analysis more explicitly to the question. Less plot summary, more argument about how betrayal drives both destruction AND justice.`
                }
            ],
            highlights: {
                1: [
                    { text: 'but her drive leads her to destruction', type: 'amber', comment: 'Also discuss justice, not just destruction' }
                ],
                2: [
                    { text: 'Euripides positions the audience to side with Medea following Jasons betrayal even in an era where men were in charge and womens expectations were to submit.', type: 'green', comment: null }
                ],
                3: [
                    { text: 'Euripides does this as in greek times of 431 BC Philosophers would often talk about the role of Logos and ethos.', type: 'green', comment: null }
                ],
                4: [
                    { text: '"...like a cloud ready to ignite into a great flame"', type: 'green', comment: null }
                ],
                5: [
                    { text: 'which uses writing techniques as such as similes and foreshadowing to build imagery', type: 'green', comment: null }
                ],
                6: [
                    { text: 'Greek writer Euripides the audience of his time to reflect', type: 'amber', comment: 'Missing verb - "prompts"' }
                ],
                7: [
                    { text: 'revenye', type: 'amber', comment: '*revenge' }
                ]
            }
        }
    }
};

