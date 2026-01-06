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
                    content: ` - <cite data-cite="1" data-type="amber">Each paragraph should link back to the question explicitly</cite>
 - <cite data-cite="2" data-type="amber">You talk a lot about "revenge" but not much "justice." Make it more clear you think revenge = justice, or focus more on justice itself.</cite>`
                },
                {
                    title: "Understanding of the text",
                    content: ` - <cite data-cite="3" data-type="green">Good understanding of how Euripides positions the audience</cite>
 - <cite data-cite="4" data-type="green">Great to include the chorus and philosophical context</cite>`
                },
                {
                    title: "Evidence from the text",
                    content: ` - <cite data-cite="5" data-type="green">Great that you're using 2 quotes per paragraph</cite>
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
            feedback: [
                {
                    title: "Coherent response to the topic",
                    content: ` - <cite data-cite="1" data-type="amber">"To what extent" requires arguments for AND against - you only argue one side</cite>
 - <cite data-cite="2" data-type="amber">Third paragraph doesn't connect to "art", "memory" or "survival" - write an essay plan first</cite>`
                },
                {
                    title: "Understanding of the text",
                    content: ` - <cite data-cite="3" data-type="green">Excellent grasp of sophisticated literary concepts</cite>
 - <cite data-cite="4" data-type="green">Strong understanding of authorial intent and positioning</cite>`
                },
                {
                    title: "Evidence from the text",
                    content: ` - <cite data-cite="5" data-type="green">Great use of quotes throughout, including single-word quotes</cite>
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
            feedback: [
                {
                    title: "Coherent response to the topic",
                    content: ` - <cite data-cite="1" data-type="amber">"How" questions need both themes AND techniques - you're only using themes</cite>
 - <cite data-cite="2" data-type="amber">Aim for two pieces of evidence per paragraph from different sources</cite>`
                },
                {
                    title: "Understanding of the text",
                    content: ` - <cite data-cite="3" data-type="green">Good understanding of the question and command term</cite>
 - <cite data-cite="4" data-type="green">Strong knowledge of text and context</cite>`
                },
                {
                    title: "Evidence from the text",
                    content: ` - <cite data-cite="5" data-type="green">Good use of quotes to support points</cite>
 - <cite data-cite="6" data-type="green">Excellent framing through authorial intent</cite>`
                },
                {
                    title: "Fluent expression",
                    content: ` - <cite data-cite="7" data-type="amber">Third paragraph needs more development</cite>
 - <cite data-cite="8" data-type="amber">Remember to stick to TEEL - first sentence should always be the topic sentence</cite>`
                },
                {
                    title: "Overall",
                    content: ` - Strong thematic understanding, but include technique analysis and aim for two distinct pieces of evidence per paragraph (aim for quotes about/by different characters). Otherwise, flesh out that 3rd paragraph and this could go up a grade.`
                }
            ],
            highlights: {
                1: [
                    { text: 'Euripides utilises the concept of revenge', type: 'amber', comment: 'Theme' },
                    { text: 'Euripides uses the theme of injustice', type: 'amber', comment: 'Theme' },
                    { text: 'Euripides utilises the theme of gender', type: 'amber', comment: 'Theme' }
                ],
                2: [
                    { text: 'Medea, whilst Seeking revenge on her husband States that a "wronged woman" is capable of becoming "the most savage creatuve."', type: 'amber', comment: 'Two quotes, same point = one piece of evidence' },
                    { text: 'In response to Jason trying to justify his disloyalty towards Medea, the chorus responds to Jason, rebuking that he has "acted wrongly" and is "mistreating" his wife.', type: 'amber', comment: 'Two quotes, same point = one piece of evidence' }
                ],
                3: [
                    { text: 'Euripides utilises the concept of revenge to criticize the predispositions of women', type: 'green', comment: '"How" - using revenge' },
                    { text: 'Euripides uses the theme of injustice to provide clarity', type: 'green', comment: '"How" - using injustice' },
                    { text: 'Euripides utilises the theme of gender to highlight the importance for women', type: 'green', comment: '"How" - using gender' }
                ],
                4: [
                    { text: 'During this time period, societal expectations included inequalities that were favourable to males', type: 'green', comment: null },
                    { text: 'women were Pecieved as being physically incapable', type: 'green', comment: null }
                ],
                5: [
                    { text: '"wronged woman"', type: 'green', comment: null },
                    { text: '"the most savage creatuve."', type: 'green', comment: null },
                    { text: '"acted wrongly"', type: 'green', comment: null },
                    { text: '"mistreating"', type: 'green', comment: null },
                    { text: '"most miserable creatures"', type: 'green', comment: null }
                ],
                6: [
                    { text: 'Euripides aims to Provoke reflection upon the audience', type: 'green', comment: null },
                    { text: 'Euripides uses Medea\'s grief in order to spark emotions of empathy', type: 'green', comment: null }
                ],
                7: [
                    { text: 'Additionally, Euripides utilises the theme of gender to highlight the importance for women despite their expected roles. After discovering Jason\'s affair, Medea states that women are the "most miserable creatures" due to their lack of a freedom during the Ancient Greek period.', type: 'amber', comment: 'Short - needs more development' }
                ],
                8: [
                    { text: 'Justice refers to the event of achieving an outcome that is morally right.', type: 'amber', comment: 'This says your paragraph is about justice, which is good, but it\'s a definition, rather than stating your stance.' }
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
            feedback: [
                {
                    title: "Coherent response to the topic",
                    content: ` - <cite data-cite="2" data-type="amber">Focus tightly on "calmly and rationally" keywords - avoid confusing with "truth"</cite>
 - <cite data-cite="1" data-type="amber">"Do you agree?" requires arguments for AND against - present both successful and unsuccessful attempts</cite>`
                },
                {
                    title: "Understanding of the text",
                    content: ` - <cite data-cite="3" data-type="green">Strong use of leadership as extra thematic flavour</cite>, just be careful it doesn't distract from your focus on the question's keywords.
 - <cite data-cite="4" data-type="green">Good understanding shown through character interactions</cite>`
                },
                {
                    title: "Evidence from the text",
                    content: ` - <cite data-cite="5" data-type="green">Great evidence weaving - multiple relevant quotes per paragraph</cite>`
                },
                {
                    title: "Fluent expression",
                    content: ` - <span class="text-green">Generally good expression throughout</span>`
                },
                {
                    title: "Overall",
                    content: ` - Good evidence and thematic focus, but stick to question keywords and include counterarguments for "Do you agree?" questions.`
                }
            ],
            highlights: {
                1: [
                    { text: 'Oedipus\' downfall highlights his lack of rationality', type: 'amber', comment: 'Unsuccessful' },
                    { text: 'Oedipus highlights that his willingness to seek the truth', type: 'amber', comment: 'Unsuccessful' },
                    { text: 'self-desires demonstrate the inability to act calmly', type: 'amber', comment: 'Unsuccessful' }
                ],
                2: [
                    { text: 'seek the truth', type: 'amber', comment: 'Not "calmly and rationally"' },
                    { text: 'see the truth', type: 'amber', comment: null },
                    { text: 'bringing everything to light', type: 'amber', comment: null },
                    { text: 'willingness to seek the truth', type: 'amber', comment: null }
                ],
                3: [
                    { text: 'leadership is consumed by excessive pride', type: 'green', comment: null },
                    { text: 'a good leader', type: 'green', comment: null },
                    { text: 'the highest of leaders', type: 'green', comment: null },
                    { text: 'challenged for his leadership', type: 'green', comment: null },
                    { text: 'his poor leadership', type: 'green', comment: null }
                ],
                4: [
                    { text: 'In response to Jason trying to justify his disloyalty towards Medea, the chorus responds to Jason', type: 'green', comment: null },
                    { text: 'dismissing all warnings from Tiresias', type: 'green', comment: null },
                    { text: 'Tiresias acts rationally stating to Oedipus', type: 'green', comment: null }
                ],
                5: [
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
            feedback: [
                {
                    title: "Coherent response to the topic",
                    content: ` - <cite data-cite="1" data-type="green">Good identification of key concepts</cite>
 - <span class="text-amber">Need to write much more - this is very short</span>`
                },
                {
                    title: "Understanding of the text",
                    content: ` - <cite data-cite="2" data-type="amber">Show you understand who said this quote and how it contributes to answering the question - don't just drop it in</cite>`
                },
                {
                    title: "Evidence from the text",
                    content: ` - <cite data-cite="3" data-type="amber">Good to mention the chorus, but without evidence or elaboration this doesn't earn points</cite>`
                },
                {
                    title: "Fluent expression",
                    content: ` - <cite data-cite="4" data-type="amber">Work on better cause → effect logic in your sentences</cite>`
                },
                {
                    title: "Overall",
                    content: ` You need to show much more understanding and write a complete essay. Did you run out of time?`
                }
            ],
            highlights: {
                1: [
                    { text: 'power', type: 'green', comment: null },
                    { text: 'hubris', type: 'green', comment: null },
                    { text: 'fate', type: 'green', comment: null },
                    { text: 'Gods', type: 'green', comment: null }
                ],
                2: [
                    { text: '"Oh Oedipus, king of the Land, our greatest power!"', type: 'amber', comment: 'Who said this? How does it answer the question?' }
                ],
                3: [
                    { text: 'through the use of the chorus', type: 'amber', comment: 'Good to mention chorus, but elaborate!' }
                ],
                4: [
                    { text: 'Exceeding your limits of power leads to hubris', type: 'amber', comment: 'Isn\'t it the other way around?' },
                    { text: 'Not knowing who yeilds the true power leads to ones fate', type: 'amber', comment: 'Generally untrue cause→effect' },
                    { text: 'Ones fate shows they have no power', type: 'amber', comment: 'Can be argued better - reads as untrue' },
                    { text: 'boosting ones confidence usually fulfils ones ego leading to hubris', type: 'amber', comment: 'Clunky - Oedipus already had hubris' }
                ]
            }
        }
    }
};


