// Sample data structure for editing suggestions
const ideas = {
    vlog: [
        {
            id: 'v1',
            title: 'Dynamic Intro Sequence',
            description: 'Start with a fast-paced montage of your best clips',
            keywords: ['intro', 'opening', 'montage'],
            previewUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="150" viewBox="0 0 200 150"><rect width="200" height="150" fill="%23252525"/><text x="50%" y="50%" fill="%23666" font-family="Arial" font-size="14" text-anchor="middle">Dynamic Intro Preview</text></svg>',
            category: 'vlog'
        },
        {
            id: 'v2',
            title: 'B-Roll Transition',
            description: 'Smooth transition using related b-roll footage',
            keywords: ['transition', 'b-roll', 'smooth'],
            previewUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="150" viewBox="0 0 200 150"><rect width="200" height="150" fill="%23252525"/><text x="50%" y="50%" fill="%23666" font-family="Arial" font-size="14" text-anchor="middle">B-Roll Preview</text></svg>',
            category: 'vlog'
        }
    ],
    tutorial: [
        {
            id: 't1',
            title: 'Step-by-Step Breakdown',
            description: 'Use numbered overlays and zoom transitions',
            keywords: ['tutorial', 'steps', 'breakdown'],
            previewUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="150" viewBox="0 0 200 150"><rect width="200" height="150" fill="%23252525"/><text x="50%" y="50%" fill="%23666" font-family="Arial" font-size="14" text-anchor="middle">Tutorial Preview</text></svg>',
            category: 'tutorial'
        }
    ],
    storytelling: [
        {
            id: 's1',
            title: 'Emotional Build-up',
            description: 'Gradual music crescendo with paced visual reveals',
            keywords: ['emotion', 'music', 'reveal'],
            previewUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="150" viewBox="0 0 200 150"><rect width="200" height="150" fill="%23252525"/><text x="50%" y="50%" fill="%23666" font-family="Arial" font-size="14" text-anchor="middle">Emotional Preview</text></svg>',
            category: 'story'
        }
    ]
};

// DOM Elements
const scriptInput = document.getElementById('script-input');
const analyzeButton = document.getElementById('analyze-button');
const resultsContainer = document.getElementById('results-container');
const inspirationContent = document.getElementById('inspiration-content');
const savedIdeasContainer = document.getElementById('saved-ideas-container');

// Filter Buttons
const filterButtons = {
    all: document.getElementById('filter-all-button'),
    vlog: document.getElementById('filter-vlog-button'),
    tutorial: document.getElementById('filter-tutorial-button'),
    story: document.getElementById('filter-story-button')
};

// Initialize the application
function init() {
    displayInspirationLibrary();
    loadSavedIdeas();
    setupEventListeners();
}

// Set up event listeners
function setupEventListeners() {
    analyzeButton.addEventListener('click', analyzeScript);
    
    // Add filter button listeners
    Object.entries(filterButtons).forEach(([category, button]) => {
        button.addEventListener('click', () => filterIdeas(category));
    });
}

// Analyze the script and generate suggestions
function analyzeScript() {
    const script = scriptInput.value.toLowerCase();
    if (!script.trim()) {
        alert('Please enter a script to analyze.');
        return;
    }

    const suggestions = findRelevantSuggestions(script);
    displaySuggestions(suggestions);
}

// Find relevant suggestions based on script keywords
function findRelevantSuggestions(script) {
    const relevantSuggestions = [];
    
    // Search through all categories and ideas
    Object.values(ideas).forEach(categoryIdeas => {
        categoryIdeas.forEach(idea => {
            if (idea.keywords.some(keyword => script.includes(keyword))) {
                relevantSuggestions.push(idea);
            }
        });
    });

    return relevantSuggestions;
}

// Display suggestions in the results container
function displaySuggestions(suggestions) {
    resultsContainer.innerHTML = '';
    
    if (suggestions.length === 0) {
        resultsContainer.innerHTML = '<p>No specific suggestions found. Try exploring our Inspiration Library below!</p>';
        return;
    }

    const suggestionsList = document.createElement('div');
    suggestionsList.className = 'suggestions-list';

    suggestions.forEach(suggestion => {
        const card = createSuggestionCard(suggestion);
        suggestionsList.appendChild(card);
    });

    resultsContainer.appendChild(suggestionsList);
}

// Create a suggestion card element
function createSuggestionCard(suggestion) {
    const card = document.createElement('div');
    card.className = 'suggestion-card glassmorphic-card';
    card.innerHTML = `
        <h3>${suggestion.title}</h3>
        <p>${suggestion.description}</p>
        <img src="${suggestion.previewUrl}" alt="${suggestion.title} preview" style="width: 200px; height: 150px;">
        <button class="neumorphic-button save-button" onclick="saveIdea('${suggestion.id}')">Save Idea</button>
    `;
    return card;
}

// Display the inspiration library
function displayInspirationLibrary() {
    inspirationContent.innerHTML = '';
    
    Object.values(ideas).flat().forEach(idea => {
        const card = createSuggestionCard(idea);
        inspirationContent.appendChild(card);
    });
}

// Filter ideas by category
function filterIdeas(category) {
    // Update active button state
    Object.values(filterButtons).forEach(button => button.classList.remove('active'));
    filterButtons[category].classList.add('active');

    const cards = inspirationContent.querySelectorAll('.suggestion-card');
    
    cards.forEach(card => {
        if (category === 'all') {
            card.style.display = 'block';
        } else {
            const ideaCategory = Object.values(ideas)
                .flat()
                .find(idea => card.querySelector('h3').textContent === idea.title)
                ?.category;
            
            card.style.display = ideaCategory === category ? 'block' : 'none';
        }
    });
}

// Save an idea to localStorage
function saveIdea(ideaId) {
    const savedIdeas = JSON.parse(localStorage.getItem('savedIdeas') || '[]');
    
    if (!savedIdeas.includes(ideaId)) {
        savedIdeas.push(ideaId);
        localStorage.setItem('savedIdeas', JSON.stringify(savedIdeas));
        loadSavedIdeas();
    }
}

// Load and display saved ideas
function loadSavedIdeas() {
    const savedIdeas = JSON.parse(localStorage.getItem('savedIdeas') || '[]');
    savedIdeasContainer.innerHTML = '';

    if (savedIdeas.length === 0) {
        savedIdeasContainer.innerHTML = '<p>No saved ideas yet. Explore the Inspiration Library to save some ideas!</p>';
        return;
    }

    savedIdeas.forEach(ideaId => {
        const idea = Object.values(ideas)
            .flat()
            .find(idea => idea.id === ideaId);

        if (idea) {
            const card = createSuggestionCard(idea);
            savedIdeasContainer.appendChild(card);
        }
    });
}

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', init);