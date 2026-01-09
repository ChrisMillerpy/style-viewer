/**
 * VCAA Rubric Data
 * Static data for the SAC rubric assessment criteria
 */

export const vcaaRubric = [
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

// Criterion titles in order matching vcaaRubric rows
export const criterionTitles = [
    'Ideas & Context',
    'Language Analysis',
    'Response to Topic',
    'Use of Evidence',
    'Structure & Expression'
];

// Band names for display
export const bandNames = ['Very Low', 'Low', 'Medium', 'High', 'Very High'];

// Band ranges for display
export const bandRanges = ['1–8', '9–16', '17–24', '25–32', '33–40'];

