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
    }
};

