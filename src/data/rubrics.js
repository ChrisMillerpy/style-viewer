/**
 * Rubric Data
 * Contains all rubrics for Section A and B, Final and SAC assessments
 */

// ============= SECTION A SAC RUBRIC =============
// (Previously vcaaRubric - the criteria-based assessment /40)

export const sectionASacRubric = [
    {
        keySkills: `<p>Explore and analyse</p>
            <ul>
                <li>the dynamics of a text including characters' motivations, the tensions in relationships, the function of settings, the complexities of plot and the role of point of view</li>
                <li>the ideas, concerns and conflicts in a text</li>
                <li>the historical context, and the social and cultural values in a text.</li>
            </ul>`,
        bands: {
            'Very Low': 'Refers to characters and concerns in the text.',
            'Low': 'Describes characters and concerns in the text.',
            'Medium': 'Engages with ideas and/or values presented in the text, including discussion of character, setting and other aspects of the text.',
            'High': 'Explains interconnected ideas and values presented in the text, including discussion of character, setting and other aspects of the text.',
            'Very High': 'Examines critically the ideas, concerns and values, and including discussion of character, setting and other aspects of the text.'
        }
    },
    {
        keySkills: 'Explore and analyse the impact of the vocabulary, text structures and language features on a text and how these elements shape meaning.',
        bands: {
            'Very Low': 'Refers to the text type or form and/or refers to vocabulary/features used in the text.',
            'Low': 'Describes aspects of the text type or form and vocabulary or features in relation to ideas, characters or concerns.',
            'Medium': 'Engages with relevant text structures, language features and vocabulary, in relation to the topic, to discuss ideas and/or concerns.',
            'High': 'Explains the relevant text structures, language features and vocabulary choices to convey ideas and concerns in the text.',
            'Very High': 'Examines critically relevant text structures, language features and vocabulary choices that convey complex and nuanced ideas.'
        }
    },
    {
        keySkills: 'Plan, construct and edit analytical writing that responds explicitly to set topics.',
        bands: {
            'Very Low': 'Recounts key moments in the narrative that have a connection with the topic.',
            'Low': 'Provides a general discussion of the text with some reference to the topic.',
            'Medium': 'Engages with the text in consideration of a topic.',
            'High': 'Explains the connections between the ideas and/or values of the text presented in response to the topic.',
            'Very High': 'Examines critically and clarifies the connections between the ideas and values of the text in response to a topic.'
        }
    },
    {
        keySkills: 'Plan, construct and edit analytical writing that uses key evidence from a text to support ideas and analysis.',
        bands: {
            'Very Low': 'Refers to key moments from the text.',
            'Low': 'Provides textual evidence in each paragraph.',
            'Medium': 'Embeds selected textual evidence that relates to an appropriate exploration of the topic.',
            'High': 'Incorporates relevant textual evidence to explain how the author has conveyed ideas in the text presented in response to the topic.',
            'Very High': 'Integrates relevant textual evidence with precision and control to examine critically the ways in which ideas are presented in the text in consideration of the topic.'
        }
    },
    {
        keySkills: 'Plan, construct and edit analytical writing that explores and refines the organisational structures of analytical writing.',
        bands: {
            'Very Low': 'Uses paraphrase to structure the response. Uses language that refers to the text.',
            'Low': 'Uses a generic paragraph structure to support a summary of the text. Uses generic language to describe the text.',
            'Medium': 'Develops cohesive paragraphs to discuss the text. Uses appropriate language to explore the text.',
            'High': 'Creates an exposition, with coherent and cohesive paragraphing. Uses precise and appropriate language and metalanguage to engage with the text.',
            'Very High': 'Composes a complex exposition with sequenced, coherent and cohesive paragraphs. Uses nuanced and appropriate language and accurate metalanguage to examine the text fluently and critically.'
        }
    }
];

export const sectionASacCriterionTitles = [
    'Ideas & Context',
    'Language Analysis',
    'Response to Topic',
    'Use of Evidence',
    'Structure & Expression'
];

// ============= SECTION A FINAL RUBRIC =============
// (Mark out of 10)

export const sectionAFinalRubric = [
    {
        mark: '9–10',
        qualities: [
            'Demonstrates a close and perceptive reading of the text, considering complexities of its ideas, concerns and values explored through the structure of the text and its language',
            'Demonstrates a clear understanding of the implications of the topic, using an appropriate strategy for dealing with it, and exploring its complexity from the basis of the text',
            'Develops a cogent, controlled and well-substantiated discussion using precise and expressive language'
        ]
    },
    {
        mark: '8',
        qualities: [
            'Demonstrates a thoughtful reading of the text, exploring its ideas, concerns and values through a discussion of the structure of the text and its language',
            'Demonstrates an understanding of the implications of the topic, exploring it from the basis of the text',
            'Develops a detailed, substantiated and coherent discussion using language fluently and confidently'
        ]
    },
    {
        mark: '7',
        qualities: [
            'Demonstrates detailed knowledge of the text throughout, including some of its ideas, concerns and values by appropriately acknowledging aspects of the structure of the text and its language',
            'Understands the topic, developing a sustained and well-supported response',
            'Develops an organised piece of writing using language accurately and appropriately'
        ]
    },
    {
        mark: '6',
        qualities: [
            'Demonstrates a clear knowledge of the text, including some elements of its ideas, concerns and values and some awareness of structure and language',
            'Develops a response to the topic, supported by appropriate evidence from the text',
            'Presents a generally organised piece of writing using language that is mostly accurate and appropriate'
        ]
    },
    {
        mark: '5',
        qualities: [
            'Demonstrates an adequate knowledge of the text and makes some reference to its ideas, concerns and values',
            'Presents a response that shows an understanding of the topic referring to evidence from the text',
            'Presents a piece of writing that communicates adequately, displaying some elements of organisation'
        ]
    },
    {
        mark: '4',
        qualities: [
            'Demonstrates basic knowledge of the text with limited reference to ideas, concerns and values',
            'Presents a response that shows some understanding of the topic',
            'Shows adequate expression and language control'
        ]
    },
    {
        mark: '3',
        qualities: [
            'Shows a familiarity with the text',
            'Shows a limited awareness of the topic',
            'Shows basic expression and language control'
        ]
    },
    {
        mark: '1–2',
        qualities: [
            'Shows limited familiarity with the text',
            'Shows a very limited awareness of the topic',
            'Uses language that is not always clear'
        ]
    },
    {
        mark: '0',
        qualities: [
            'Shows no knowledge of the text and/or no attempt to engage with the topic and/or only minimal control of language'
        ]
    }
];

// ============= SECTION B FINAL RUBRIC =============
// (Mark out of 10)

export const sectionBFinalRubric = [
    {
        mark: '9–10',
        qualities: [
            'Demonstrates insightful consideration of the ideas raised by the title and stimulus in connection with a Framework of Ideas',
            'Creates a cohesive text with an explicit purpose(s) and an appropriate voice',
            'Demonstrates sophisticated control of language and text structure(s), that makes rich use of vocabulary and language features'
        ]
    },
    {
        mark: '8',
        qualities: [
            'Demonstrates an astute exploration of the ideas raised by the title and stimulus in connection with a Framework of Ideas',
            'Creates a coherent text with an explicit purpose(s) and an appropriate voice',
            'Demonstrates confident control of language and text structure(s), that makes thoughtful use of vocabulary and language features'
        ]
    },
    {
        mark: '7',
        qualities: [
            'Demonstrates a detailed connection to the ideas raised by the title and stimulus related to a Framework of Ideas',
            'Creates a coordinated text with a clear purpose(s) and an appropriate voice',
            'Demonstrates sound control of language and text structure(s), that makes clear use of vocabulary and language features'
        ]
    },
    {
        mark: '6',
        qualities: [
            'Develops a clear connection to the ideas raised by the title and stimulus with reference to a Framework of Ideas',
            'Creates a connected text with a clear purpose(s) and an appropriate voice',
            'Demonstrates clear control of language and text structure(s), makes effective use of vocabulary and language features'
        ]
    },
    {
        mark: '5',
        qualities: [
            'Develops an adequate connection to the ideas raised by the title and stimulus with reference to a Framework of Ideas',
            'Creates an organised text that is linked to a purpose(s) and has an appropriate voice',
            'Demonstrates adequate control of language and text structure(s), that makes some use of vocabulary and language features'
        ]
    },
    {
        mark: '4',
        qualities: [
            'Shows a basic connection to the ideas raised by the title and stimulus',
            'Shows some connection to a purpose(s) and some awareness of voice',
            'Shows basic control of language and text structure(s), that makes simple use of vocabulary and language features'
        ]
    },
    {
        mark: '3',
        qualities: [
            'Shows limited connection to the ideas raised by the title and stimulus',
            'Shows limited awareness of purpose or appropriate voice',
            'Shows limited control of language and structure'
        ]
    },
    {
        mark: '1–2',
        qualities: [
            'Shows little or no apparent connection to ideas raised by the title and stimulus',
            'Shows little awareness of the purpose(s) of their text',
            'Uses language that is not always clear'
        ]
    },
    {
        mark: '0',
        qualities: [
            'Shows no knowledge of the task and/or no attempt to engage with the task'
        ]
    }
];

// ============= SECTION B SAC RUBRIC =============
// (Key skills based assessment /40)

export const sectionBSacRubric = [
    {
        keySkills: 'Generate and use ideas, and discuss, develop and extend ideas.',
        bands: {
            'Very Low': 'Identifies an idea.',
            'Low': 'Presents an idea.',
            'Medium': 'Builds an idea using an appropriate sequence.',
            'High': 'Explores an idea(s) through a cohesive sequence.',
            'Very High': 'Develops a series of ideas that are meaningfully connected.'
        }
    },
    {
        keySkills: 'Create text with a stated purpose (to express, to reflect, to explain or to argue) and an understanding of context (including mode) and audience.',
        bands: {
            'Very Low': 'Refers to an audience or acknowledges a reader.',
            'Low': 'Demonstrates an awareness of audience and purpose.',
            'Medium': 'Uses signals or signposts to indicate audience, purpose, and context, through explicit acknowledgement or implicit references to place, people or purpose.',
            'High': 'Engages with audience, purpose and context through the use of appropriate voice, register and metalanguage.',
            'Very High': 'Connects audience, purpose and context through the specific use of voice, tone, register and metalanguage.'
        }
    },
    {
        keySkills: 'Experiment with vocabulary, text structures and language features for effective and cohesive writing.',
        bands: {
            'Very Low': 'Attempts a recognisable text structure with examples of appropriate vocabulary choices.',
            'Low': 'Uses a recognisable text structure and includes appropriate vocabulary choices.',
            'Medium': 'Applies an appropriate text structure, language features and vocabulary in consideration of ideas and audience.',
            'High': 'Explores an appropriate text structure, engages with language features and vocabulary.',
            'Very High': 'Engages creatively with text structure, language features and vocabulary and that promote the exploration of ideas.'
        }
    },
    {
        keySkills: 'Explore and employ voices appropriate to purpose, context (including mode) and audience.',
        bands: {
            'Very Low': 'Attempts to construct a voice.',
            'Low': 'Uses a generic voice.',
            'Medium': 'Constructs a distinct voice.',
            'High': 'Creates and sustains a credible voice.',
            'Very High': 'Creates an apt, sustained and individual voice.'
        }
    },
    {
        keySkills: 'Apply standard and non-standard conventions of language, including syntax, punctuation and spelling, where appropriate.',
        bands: {
            'Very Low': 'Shows an awareness of conventions of language.',
            'Low': 'Uses generic conventions of language and an identifiable register connected with the text structure.',
            'Medium': 'Uses appropriate conventions of language and register in relation to text structure.',
            'High': 'Employs precise conventions of language appropriate to text structure.',
            'Very High': 'Employs considered and intentional conventions of language to text structure across the whole text.'
        }
    }
];

export const sectionBSacCriterionTitles = [
    'Ideas Development',
    'Purpose & Audience',
    'Text Structure & Language',
    'Voice',
    'Language Conventions'
];

// ============= SHARED CONSTANTS =============

// Band names for display (shared across SAC rubrics)
export const bandNames = ['Very Low', 'Low', 'Medium', 'High', 'Very High'];

// Band ranges for SAC rubrics (/40)
export const bandRanges = ['1–8', '9–16', '17–24', '25–32', '33–40'];


