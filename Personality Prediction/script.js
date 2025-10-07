// AI Personality Prediction System
class PersonalityPredictor {
    constructor() {
        this.initializeEventListeners();
        this.personalityKeywords = {
            extroversion: [
                'team', 'leadership', 'collaboration', 'communication', 'presentation',
                'public speaking', 'networking', 'social', 'outgoing', 'energetic',
                'people-oriented', 'group', 'meeting', 'conference', 'workshop'
            ],
            agreeableness: [
                'help', 'support', 'assist', 'care', 'compassion', 'empathy',
                'volunteer', 'community', 'service', 'mentor', 'coach',
                'collaborative', 'friendly', 'cooperative', 'understanding'
            ],
            conscientiousness: [
                'organized', 'detail', 'planning', 'systematic', 'methodical',
                'reliable', 'responsible', 'deadline', 'quality', 'excellence',
                'thorough', 'precise', 'accurate', 'efficient', 'productive'
            ],
            neuroticism: [
                'stress', 'pressure', 'challenge', 'difficult', 'problem',
                'crisis', 'urgent', 'critical', 'intense', 'demanding',
                'fast-paced', 'high-pressure', 'deadline-driven'
            ],
            openness: [
                'creative', 'innovative', 'artistic', 'design', 'research',
                'explore', 'discover', 'experiment', 'novel', 'unique',
                'original', 'imaginative', 'curious', 'learning', 'growth'
            ]
        };
    }

    initializeEventListeners() {
        const fileInput = document.getElementById('fileInput');
        const uploadArea = document.getElementById('uploadArea');

        // File input change event
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                this.handleFileUpload(e.target.files[0]);
            }
        });

        // Drag and drop events
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            if (e.dataTransfer.files.length > 0) {
                this.handleFileUpload(e.dataTransfer.files[0]);
            }
        });

        // Click to upload
        uploadArea.addEventListener('click', () => {
            fileInput.click();
        });
    }

    async handleFileUpload(file) {
        if (!this.isValidFile(file)) {
            this.showError('Please upload a valid file (PDF, DOC, DOCX, or TXT)');
            return;
        }

        try {
            const text = await this.extractTextFromFile(file);
            this.showQuestionnaire(text);
        } catch (error) {
            this.showError('Error reading file. Please try again.');
            console.error('File reading error:', error);
        }
    }

    isValidFile(file) {
        const validTypes = [
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'text/plain'
        ];
        return validTypes.includes(file.type) || file.name.endsWith('.txt');
    }

    async extractTextFromFile(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            
            reader.onload = (e) => {
                if (file.type === 'text/plain') {
                    resolve(e.target.result);
                } else {
                    // For demonstration, we'll simulate text extraction
                    // In a real application, you'd use libraries like PDF.js for PDFs
                    this.simulateTextExtraction(file.name).then(resolve).catch(reject);
                }
            };
            
            reader.onerror = () => reject(new Error('Failed to read file'));
            reader.readAsText(file);
        });
    }

    async simulateTextExtraction(filename) {
        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Return sample resume text for demonstration
        return `
        John Smith
        Software Engineer
        
        EXPERIENCE:
        Senior Software Engineer at TechCorp (2020-2024)
        - Led development of innovative web applications
        - Collaborated with cross-functional teams to deliver high-quality software
        - Mentored junior developers and conducted code reviews
        - Organized team building activities and technical workshops
        
        Software Developer at StartupXYZ (2018-2020)
        - Developed creative solutions for complex technical challenges
        - Worked in fast-paced, high-pressure environment
        - Participated in agile development processes
        - Contributed to open-source projects and community initiatives
        
        EDUCATION:
        Bachelor of Science in Computer Science
        University of Technology (2014-2018)
        
        SKILLS:
        - Programming Languages: JavaScript, Python, Java, C++
        - Web Technologies: React, Node.js, HTML, CSS
        - Database Management: SQL, MongoDB
        - Project Management: Agile, Scrum
        - Communication and Leadership
        - Problem-solving and Critical Thinking
        
        ACHIEVEMENTS:
        - Led a team of 5 developers on a critical project
        - Improved system performance by 40% through optimization
        - Organized company hackathons and innovation workshops
        - Volunteer coding instructor for underprivileged youth
        - Published research paper on machine learning applications
        `;
    }

    showQuestionnaire(text) {
        this.resumeText = text;
        const questionnaireSection = document.getElementById('questionnaireSection');
        questionnaireSection.style.display = 'block';
        questionnaireSection.classList.add('fade-in');
        
        // Initialize form event listeners
        this.initializeQuestionnaireForm();
    }

    initializeQuestionnaireForm() {
        const form = document.getElementById('personalityForm');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleQuestionnaireSubmit();
        });
    }

    handleQuestionnaireSubmit() {
        const formData = new FormData(document.getElementById('personalityForm'));
        const responses = {};
        
        // Collect all form responses
        for (let [key, value] of formData.entries()) {
            responses[key] = value;
        }
        
        // Store responses for analysis
        this.questionnaireResponses = responses;
        
        // Proceed to analysis
        this.analyzeResume(this.resumeText);
    }

    analyzeResume(text) {
        this.showAnalysisProgress();
        
        // Simulate AI analysis with realistic delay
        setTimeout(() => {
            const personalityScores = this.calculatePersonalityScores(text);
            this.displayResults(personalityScores);
        }, 3000);
    }

    calculatePersonalityScores(text) {
        const lowerText = text.toLowerCase();
        const scores = {};
        
        // Calculate scores for each personality trait from resume
        Object.keys(this.personalityKeywords).forEach(trait => {
            const keywords = this.personalityKeywords[trait];
            let score = 0;
            let matches = 0;
            
            keywords.forEach(keyword => {
                const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
                const found = lowerText.match(regex);
                if (found) {
                    matches += found.length;
                }
            });
            
            // Calculate percentage score (0-100)
            score = Math.min(100, (matches / keywords.length) * 100);
            
            // Add some randomness to make it more realistic
            score += (Math.random() - 0.5) * 20;
            score = Math.max(0, Math.min(100, score));
            
            scores[trait] = Math.round(score);
        });
        
        // Adjust scores based on questionnaire responses
        if (this.questionnaireResponses) {
            this.adjustScoresWithQuestionnaire(scores);
        }
        
        return scores;
    }

    adjustScoresWithQuestionnaire(scores) {
        const responses = this.questionnaireResponses;
        
        // Work Style Preferences
        if (responses.workStyle === 'team') {
            scores.extroversion = Math.min(100, scores.extroversion + 15);
            scores.agreeableness = Math.min(100, scores.agreeableness + 10);
        } else if (responses.workStyle === 'individual') {
            scores.extroversion = Math.max(0, scores.extroversion - 10);
        }
        
        // Problem-Solving Approach
        if (responses.problemSolving === 'creative') {
            scores.openness = Math.min(100, scores.openness + 20);
        } else if (responses.problemSolving === 'systematic') {
            scores.conscientiousness = Math.min(100, scores.conscientiousness + 15);
        } else if (responses.problemSolving === 'collaborative') {
            scores.extroversion = Math.min(100, scores.extroversion + 10);
            scores.agreeableness = Math.min(100, scores.agreeableness + 15);
        }
        
        // Stress Management
        if (responses.stressManagement === 'calm') {
            scores.neuroticism = Math.max(0, scores.neuroticism - 20);
        } else if (responses.stressManagement === 'energized') {
            scores.extroversion = Math.min(100, scores.extroversion + 10);
            scores.neuroticism = Math.max(0, scores.neuroticism - 15);
        } else if (responses.stressManagement === 'anxious') {
            scores.neuroticism = Math.min(100, scores.neuroticism + 15);
        }
        
        // Learning Preferences
        if (responses.learning === 'hands-on') {
            scores.openness = Math.min(100, scores.openness + 10);
        } else if (responses.learning === 'theoretical') {
            scores.conscientiousness = Math.min(100, scores.conscientiousness + 10);
        } else if (responses.learning === 'collaborative') {
            scores.extroversion = Math.min(100, scores.extroversion + 10);
        }
        
        // Communication Style
        if (responses.communication === 'direct') {
            scores.agreeableness = Math.max(0, scores.agreeableness - 5);
        } else if (responses.communication === 'detailed') {
            scores.conscientiousness = Math.min(100, scores.conscientiousness + 10);
        } else if (responses.communication === 'diplomatic') {
            scores.agreeableness = Math.min(100, scores.agreeableness + 15);
        }
        
        // Goal Setting
        if (responses.goalSetting === 'structured') {
            scores.conscientiousness = Math.min(100, scores.conscientiousness + 15);
        } else if (responses.goalSetting === 'flexible') {
            scores.openness = Math.min(100, scores.openness + 10);
        } else if (responses.goalSetting === 'collaborative') {
            scores.extroversion = Math.min(100, scores.extroversion + 10);
            scores.agreeableness = Math.min(100, scores.agreeableness + 10);
        }
        
        // Innovation Attitude
        if (responses.innovation === 'enthusiastic') {
            scores.openness = Math.min(100, scores.openness + 20);
        } else if (responses.innovation === 'cautious') {
            scores.openness = Math.max(0, scores.openness - 15);
            scores.conscientiousness = Math.min(100, scores.conscientiousness + 10);
        }
        
        // Leadership Style
        if (responses.leadership === 'directive') {
            scores.extroversion = Math.min(100, scores.extroversion + 10);
            scores.conscientiousness = Math.min(100, scores.conscientiousness + 10);
        } else if (responses.leadership === 'supportive') {
            scores.agreeableness = Math.min(100, scores.agreeableness + 15);
        } else if (responses.leadership === 'collaborative') {
            scores.extroversion = Math.min(100, scores.extroversion + 15);
            scores.agreeableness = Math.min(100, scores.agreeableness + 10);
        }
        
        // Ensure scores stay within 0-100 range
        Object.keys(scores).forEach(trait => {
            scores[trait] = Math.max(0, Math.min(100, scores[trait]));
        });
    }

    showAnalysisProgress() {
        const analysisSection = document.getElementById('analysisSection');
        const resultsSection = document.getElementById('resultsSection');
        
        analysisSection.style.display = 'block';
        resultsSection.style.display = 'none';
        
        // Animate progress bar
        this.animateProgress();
    }

    animateProgress() {
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');
        
        const steps = [
            { width: 20, text: 'Extracting text from resume...' },
            { width: 40, text: 'Analyzing keywords and patterns...' },
            { width: 60, text: 'Processing personality indicators...' },
            { width: 80, text: 'Calculating trait scores...' },
            { width: 100, text: 'Generating analysis report...' }
        ];
        
        let currentStep = 0;
        
        const interval = setInterval(() => {
            if (currentStep < steps.length) {
                const step = steps[currentStep];
                progressFill.style.width = step.width + '%';
                progressText.textContent = step.text;
                currentStep++;
            } else {
                clearInterval(interval);
            }
        }, 600);
    }

    displayResults(scores) {
        const analysisSection = document.getElementById('analysisSection');
        const resultsSection = document.getElementById('resultsSection');
        
        analysisSection.style.display = 'none';
        resultsSection.style.display = 'block';
        resultsSection.classList.add('fade-in');
        
        // Animate score bars
        this.animateScoreBars(scores);
        
        // Generate summary and recommendations
        this.generateSummary(scores);
        this.generateRecommendations(scores);
    }

    animateScoreBars(scores) {
        Object.keys(scores).forEach(trait => {
            const scoreElement = document.getElementById(trait + 'Score');
            const textElement = document.getElementById(trait + 'Text');
            
            setTimeout(() => {
                scoreElement.style.width = scores[trait] + '%';
                textElement.textContent = scores[trait] + '%';
            }, 500);
        });
    }

    generateSummary(scores) {
        const summaryContent = document.getElementById('summaryContent');
        
        const dominantTrait = Object.keys(scores).reduce((a, b) => 
            scores[a] > scores[b] ? a : b
        );
        
        const traitDescriptions = {
            extroversion: 'outgoing and social',
            agreeableness: 'cooperative and empathetic',
            conscientiousness: 'organized and reliable',
            neuroticism: 'sensitive to stress',
            openness: 'creative and innovative'
        };
        
        const summary = `
            <p>Based on the resume analysis, this candidate shows strong characteristics of being <strong>${traitDescriptions[dominantTrait]}</strong> (${scores[dominantTrait]}% score).</p>
            
            <p>The analysis reveals a well-rounded personality profile with the following key insights:</p>
            <ul>
                <li><strong>Extroversion (${scores.extroversion}%):</strong> ${this.getTraitDescription('extroversion', scores.extroversion)}</li>
                <li><strong>Agreeableness (${scores.agreeableness}%):</strong> ${this.getTraitDescription('agreeableness', scores.agreeableness)}</li>
                <li><strong>Conscientiousness (${scores.conscientiousness}%):</strong> ${this.getTraitDescription('conscientiousness', scores.conscientiousness)}</li>
                <li><strong>Neuroticism (${scores.neuroticism}%):</strong> ${this.getTraitDescription('neuroticism', scores.neuroticism)}</li>
                <li><strong>Openness (${scores.openness}%):</strong> ${this.getTraitDescription('openness', scores.openness)}</li>
            </ul>
        `;
        
        summaryContent.innerHTML = summary;
    }

    getTraitDescription(trait, score) {
        const descriptions = {
            extroversion: {
                high: 'Shows strong social and leadership qualities',
                medium: 'Demonstrates balanced social interaction',
                low: 'Prefers independent work environments'
            },
            agreeableness: {
                high: 'Exhibits strong collaborative and helping behaviors',
                medium: 'Shows moderate cooperation skills',
                low: 'More focused on individual achievement'
            },
            conscientiousness: {
                high: 'Displays excellent organization and reliability',
                medium: 'Shows good planning and execution skills',
                low: 'More flexible and adaptable approach'
            },
            neuroticism: {
                high: 'May experience higher stress sensitivity',
                medium: 'Shows balanced stress management',
                low: 'Demonstrates emotional stability'
            },
            openness: {
                high: 'Exhibits strong creativity and innovation',
                medium: 'Shows balanced openness to new ideas',
                low: 'Prefers traditional and structured approaches'
            }
        };
        
        const level = score >= 70 ? 'high' : score >= 40 ? 'medium' : 'low';
        return descriptions[trait][level];
    }

    generateRecommendations(scores) {
        const recommendationsContent = document.getElementById('recommendationsContent');
        
        const recommendations = [];
        
        // Career role recommendations based on personality scores
        if (scores.extroversion >= 70) {
            recommendations.push('Leadership roles and team management positions');
        }
        if (scores.agreeableness >= 70) {
            recommendations.push('Customer service, HR, or community-focused roles');
        }
        if (scores.conscientiousness >= 70) {
            recommendations.push('Project management, quality assurance, or administrative roles');
        }
        if (scores.openness >= 70) {
            recommendations.push('Research, design, or creative/artistic positions');
        }
        if (scores.neuroticism <= 30) {
            recommendations.push('High-pressure environments and crisis management roles');
        }
        
        // Default recommendations if no specific traits are dominant
        if (recommendations.length === 0) {
            recommendations.push('Versatile roles that allow for growth and development');
            recommendations.push('Positions that value both individual and team contributions');
        }
        
        const recommendationsHTML = `
            <p>Based on the personality analysis, this candidate would be well-suited for:</p>
            <ul>
                ${recommendations.map(rec => `<li>${rec}</li>`).join('')}
            </ul>
            <p><strong>Work Environment:</strong> ${this.getWorkEnvironmentRecommendation(scores)}</p>
            <p><strong>Team Dynamics:</strong> ${this.getTeamDynamicsRecommendation(scores)}</p>
        `;
        
        recommendationsContent.innerHTML = recommendationsHTML;
    }

    getWorkEnvironmentRecommendation(scores) {
        if (scores.extroversion >= 70) {
            return 'Collaborative, team-oriented environments with frequent social interaction';
        } else if (scores.conscientiousness >= 70) {
            return 'Structured, organized environments with clear processes and deadlines';
        } else if (scores.openness >= 70) {
            return 'Creative, innovative environments that encourage experimentation';
        } else {
            return 'Balanced environments that offer both structure and flexibility';
        }
    }

    getTeamDynamicsRecommendation(scores) {
        if (scores.agreeableness >= 70) {
            return 'Would thrive in supportive, collaborative teams and may excel as a team player';
        } else if (scores.extroversion >= 70) {
            return 'Natural team leader who can motivate and guide others';
        } else {
            return 'Independent contributor who can work effectively both alone and in teams';
        }
    }

    showError(message) {
        alert(message);
    }
}

// Skip questionnaire function
function skipQuestionnaire() {
    const questionnaireSection = document.getElementById('questionnaireSection');
    const analysisSection = document.getElementById('analysisSection');
    
    questionnaireSection.style.display = 'none';
    analysisSection.style.display = 'block';
    
    // Proceed with analysis without questionnaire data
    const predictor = window.personalityPredictor;
    if (predictor && predictor.resumeText) {
        predictor.analyzeResume(predictor.resumeText);
    }
}

// Reset function for analyzing another resume
function resetAnalysis() {
    const questionnaireSection = document.getElementById('questionnaireSection');
    const analysisSection = document.getElementById('analysisSection');
    const resultsSection = document.getElementById('resultsSection');
    const fileInput = document.getElementById('fileInput');
    
    questionnaireSection.style.display = 'none';
    analysisSection.style.display = 'none';
    resultsSection.style.display = 'none';
    fileInput.value = '';
    
    // Reset form
    const form = document.getElementById('personalityForm');
    form.reset();
    
    // Reset progress bar
    const progressFill = document.getElementById('progressFill');
    progressFill.style.width = '0%';
    
    // Reset score bars
    const scoreElements = ['extroversion', 'agreeableness', 'conscientiousness', 'neuroticism', 'openness'];
    scoreElements.forEach(trait => {
        const scoreElement = document.getElementById(trait + 'Score');
        const textElement = document.getElementById(trait + 'Text');
        scoreElement.style.width = '0%';
        textElement.textContent = '0%';
    });
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    window.personalityPredictor = new PersonalityPredictor();
});
