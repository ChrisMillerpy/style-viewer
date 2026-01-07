// Infographic interaction handler with side panel and connecting lines
(function() {
    'use strict';
    
    let currentHotspot = null;
    let hoverTimeout = null;
    
    // Information content for each hotspot
    const hotspotContent = {
        'personalised': {
            title: 'Personalised Through Triaging',
            content: 'Our AI analyzes each student\'s work to identify a small number of the most important issues and skills to build, managing working memory capacity (Cowan, 2001, 2014; Lee, 2008, 2019). We prioritize higher-order concerns (HOCs) - task alignment, structure, and analysis - over lower-order concerns (LOCs) like grammar and punctuation (McCarthy, Roscoe, Allen, Likens & McNamara, 2022; Purdue OWL). This ensures feedback addresses foundational issues first, making it both actionable and effective.'
        },
        'whats-working-placement': {
            title: 'Starting with Strengths',
            content: 'Positive feedback is placed first to lower the affective filter students may have when receiving criticism (Hammond, 2015). It also provides evidence for a belief in the student that they can achieve the recommendations - a key component of the Wise Feedback model (Cohen, Steele, & Ross, 2006; Yeager & Dweck, 2012).'
        },
        'whats-working-content': {
            title: 'Tangible and Descriptive Praise',
            content: 'It\'s crucial that "What\'s Working" is specific and descriptive, ensuring students understand exactly what they\'re doing well and should continue doing, rather than offering generic praise like "good job" (Hattie & Timperley, 2007; Kluger & DeNisi, 1996). Students report the desire to know concretely what they are doing well, to help them replicate those successes in future work (Wu & Schunn, 2020).'
        },
        'improvement-flexible-title': {
            title: 'Flexible, Descriptive Titles',
            content: 'Rather than "Improvement #1," the actual feedback uses a concise and gentle summary of the suggested improvement, such as "Strengthen Your Evidence" or "Develop Topic Sentences."'
        },
        'improvement-structure': {
            title: 'Improvement in Two Sentences',
            content: 'Each improvement follows a precise structure (Hattie & Timperley, 2007): Sentence 1 combines Feed Up (the goal students should aim for) and Feed Back (what they did and how it falls short). Sentence 2 focuses entirely on Feed Forward (how to implement a fix). The Feed Forward sentence emphasizes process-level strategies (how to approach essay writing generally) rather than only task-level fixes (how to fix this specific essay), as process feedback has greater transfer to future work. Feed Forward gets its own sentence because Hattie & Timperley found it has the largest effect size on learning.'
        },
        'improvement2-skills': {
            title: 'Two Different Skills',
            content: 'The triage system identifies, in most cases, two improvements related to quite different skills: Improvement #1 addresses the more fundamental skill (often a higher-order concern), while Improvement #2 addresses a more secondary skill (another higher-order, or lower-order concern if relevant).'
        },
        'improvement2-zpd': {
            title: 'Zone of Proximal Development',
            content: 'Suggestions are calibrated to be just slightly above the student\'s current ability, rather than aiming for immediate mastery of a skill. This follows Vygotsky\'s Zone of Proximal Development (ZPD) principle - targeting skills that are within reach with appropriate support and effort.'
        },
        'word-count': {
            title: 'Optimal Length for Engagement',
            content: 'The 75-85 word constraint represents what we believe to be optimal: comprehensive enough to provide meaningful guidance, but concise enough to avoid overwhelming students. Research shows that feedback which is too long or complicated often results in it being ignored (Shute, 2008). \n\nThis feedback is designed as a discussion starter - leading into a dialogue between student and AI, in which more information can be revealed as the student requests it. Dialogue-based feedback is more effective than monologue feedback (Carless & Boud, 2018; Yang & Carless, 2013).'
        },
        'format-flexibility': {
            title: 'Intelligent Format Adaptation',
            content: 'While we have a general structure, an overly rigid format can appear disingenuous or fail to account for special cases. The AI intelligently deviates when necessary, such as: \n- student only wrote half an essay\n- high performing student needs more detail\n- inappropriate content.\nThe described format is the standard, but the AI can adapt to student needs outside the format if necessary.'
        },
        'whats-working': {
            title: 'What\'s Working',
            content: 'This section celebrates student strengths and specific successes in their work. By highlighting what they did well, we build confidence and help students understand which strategies to continue using. This positive opening creates a growth mindset foundation for the improvements that follow.'
        },
        'improvement-structure': {
            title: '2-Sentence Improvement',
            content: 'Each improvement follows a precise two-sentence pattern flowing through the Hattie & Timperley (2007) feedback model. Sentence 1 combines Feed Up (the goal) and Feed Back (the gap), Sentence 2 is Feed Forward (the fix): a process-level strategy the student can apply.\n\ne.g. "When the question says X, you need to do Y, but your essay does Z. When planning circle the key terms and ensure you\'re doing Y."'
        },
        'improvement-sentences': {
            title: 'Concise, Gentle Improvement Titles',
            content: 'The improvement heading is a brief (6 words max), gentle summary of what to improve, like "Strengthen Evidence" or "Improve Paragraph Structure." This frames the feedback as a specific, achievable goal rather than just pointing out problems. It\'s direct but supportive.'
        },
        'improvement-process': {
            title: 'Process-Level Strategies',
            content: 'The second sentence of each improvement focuses on HOW to improve (process) rather than just WHAT to fix (task). For example: "Read your work aloud to catch errors" or "Ask yourself after each paragraph: does this link to my thesis?" This teaches transferable skills students can use in future work.'
        },
    };
    
    // Get DOM elements
    const wrapper = document.querySelector('.infographic-wrapper');
    const panel = document.getElementById('info-card-panel');
    const title = panel.querySelector('.info-card-title');
    const content = panel.querySelector('.info-card-content');
    const closeBtn = panel.querySelector('.info-card-close');
    const hotspots = document.querySelectorAll('.hotspot');
    const connectionLine = document.getElementById('connection-line');
    
    // Calculate line coordinates from hotspot to panel
    function updateConnectionLine(hotspotElement) {
        if (!hotspotElement || !panel.classList.contains('active')) {
            connectionLine.setAttribute('opacity', '0');
            return;
        }
        
        const hotspotRect = hotspotElement.getBoundingClientRect();
        const wrapperRect = wrapper.getBoundingClientRect();
        const panelRect = panel.getBoundingClientRect();
        
        // Only draw line if panel has actual width (animation complete)
        if (panelRect.width < 100) {
            connectionLine.setAttribute('opacity', '0');
            return;
        }
        
        // Hotspot center relative to wrapper
        const x1 = hotspotRect.left + hotspotRect.width / 2 - wrapperRect.left;
        const y1 = hotspotRect.top + hotspotRect.height / 2 - wrapperRect.top;
        
        // Panel left edge center relative to wrapper
        const x2 = panelRect.left - wrapperRect.left;
        const y2 = panelRect.top + panelRect.height / 2 - wrapperRect.top;
        
        connectionLine.setAttribute('x1', x1);
        connectionLine.setAttribute('y1', y1);
        connectionLine.setAttribute('x2', x2);
        connectionLine.setAttribute('y2', y2);
        connectionLine.setAttribute('opacity', '1');
    }
    
    // Show info card
    function showInfoCard(hotspotId, hotspotElement) {
        const info = hotspotContent[hotspotId];
        if (!info) return;
        
        currentHotspot = hotspotElement;
        
        title.textContent = info.title;
        content.textContent = info.content;
        
        wrapper.classList.add('panel-open');
        panel.classList.add('active');
        
        // Wait for panel animation to complete before drawing line
        setTimeout(() => {
            updateConnectionLine(hotspotElement);
        }, 400);
    }
    
    // Hide info card
    function hideInfoCard() {
        wrapper.classList.remove('panel-open');
        panel.classList.remove('active');
        connectionLine.setAttribute('opacity', '0');
        currentHotspot = null;
    }
    
    // Add event listeners to hotspots
    hotspots.forEach(hotspot => {
        hotspot.addEventListener('click', (e) => {
            e.stopPropagation();
            
            const hotspotId = hotspot.getAttribute('data-hotspot');
            
            // If clicking the same hotspot, close the panel
            if (currentHotspot === hotspot && panel.classList.contains('active')) {
                hideInfoCard();
                return;
            }
            
            // Otherwise, show (or transition to) this hotspot's info
            showInfoCard(hotspotId, hotspot);
        });
        
        // Show on hover after a delay
        hotspot.addEventListener('mouseenter', (e) => {
            // Clear any existing timeout
            if (hoverTimeout) {
                clearTimeout(hoverTimeout);
            }
            
            hoverTimeout = setTimeout(() => {
                const hotspotId = hotspot.getAttribute('data-hotspot');
                showInfoCard(hotspotId, hotspot);
            }, 500);
        });
        
        hotspot.addEventListener('mouseleave', () => {
            if (hoverTimeout) {
                clearTimeout(hoverTimeout);
                hoverTimeout = null;
            }
        });
    });
    
    // Close button
    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        hideInfoCard();
    });
    
    // ESC key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && panel.classList.contains('active')) {
            hideInfoCard();
        }
    });
    
    // Update line on window resize
    window.addEventListener('resize', () => {
        if (currentHotspot && panel.classList.contains('active')) {
            updateConnectionLine(currentHotspot);
        }
    });
})();

