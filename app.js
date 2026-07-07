// Lesson content database
const lessons = {
    'ai-basics': {
        title: 'What is Artificial Intelligence?',
        content: `
            <h3>What is Artificial Intelligence?</h3>
            <p>Artificial Intelligence (AI) refers to computer systems designed to perform tasks that typically require human intelligence. These tasks include learning from experience, recognizing patterns, understanding language, and making decisions.</p>
            
            <h3>Key Characteristics of AI:</h3>
            <p><strong>Learning:</strong> AI systems improve over time as they encounter more data and examples.</p>
            <p><strong>Adaptation:</strong> They adjust their behavior based on new information and changing circumstances.</p>
            <p><strong>Pattern Recognition:</strong> AI can identify complex patterns in large amounts of data.</p>
            <p><strong>Problem Solving:</strong> AI systems can find solutions to problems they haven't explicitly been programmed to solve.</p>
            
            <h3>Real-World Examples:</h3>
            <p>• ChatGPT and language models for text generation</p>
            <p>• Computer vision systems for image recognition</p>
            <p>• Recommendation systems (Netflix, Spotify)</p>
            <p>• Autonomous vehicles</p>
            <p>• Medical diagnosis systems</p>
            
            <h3>AI vs Human Intelligence:</h3>
            <p>While AI excels at processing vast amounts of data quickly, humans are better at creative thinking, understanding context, and making intuitive judgments. The future of AI involves complementary human-AI collaboration.</p>
        `
    },
    'ml-basics': {
        title: 'Machine Learning Fundamentals',
        content: `
            <h3>What is Machine Learning?</h3>
            <p>Machine Learning (ML) is a subset of AI where systems learn directly from data without being explicitly programmed for every scenario. Instead of following hard-coded rules, ML systems discover patterns and rules from examples.</p>
            
            <h3>Types of Machine Learning:</h3>
            <p><strong>Supervised Learning:</strong> Learning from labeled data (e.g., emails labeled as spam/not spam). Used for classification and prediction tasks.</p>
            <p><strong>Unsupervised Learning:</strong> Finding hidden patterns in unlabeled data. Used for clustering and discovering relationships.</p>
            <p><strong>Reinforcement Learning:</strong> Learning through trial and error with rewards and penalties. Used in game AI and robotics.</p>
            
            <h3>The Machine Learning Process:</h3>
            <p>1. <strong>Data Collection:</strong> Gather relevant data for the problem</p>
            <p>2. <strong>Data Preparation:</strong> Clean and organize the data</p>
            <p>3. <strong>Feature Engineering:</strong> Select important characteristics</p>
            <p>4. <strong>Model Training:</strong> Let the algorithm learn from data</p>
            <p>5. <strong>Evaluation:</strong> Test how well it works</p>
            <p>6. <strong>Deployment:</strong> Use it in the real world</p>
            
            <h3>Common ML Algorithms:</h3>
            <p>• Decision Trees - Simple but powerful</p>
            <p>• Random Forests - Multiple decision trees</p>
            <p>• Neural Networks - Inspired by brain structure</p>
            <p>• Support Vector Machines - Great for classification</p>
        `
    },
    'neural-networks': {
        title: 'Neural Networks 101',
        content: `
            <h3>What are Neural Networks?</h3>
            <p>Neural networks are computational models inspired by how the human brain works. They consist of interconnected nodes (neurons) that process information and learn patterns from data.</p>
            
            <h3>Structure of a Neural Network:</h3>
            <p><strong>Input Layer:</strong> Receives raw data (e.g., pixel values from an image)</p>
            <p><strong>Hidden Layers:</strong> Process information and extract features. More layers = deeper learning = can learn more complex patterns</p>
            <p><strong>Output Layer:</strong> Produces the final prediction or decision</p>
            
            <h3>How Neurons Work:</h3>
            <p>Each neuron receives inputs, applies weights to them, sums them up, and passes through an activation function. This creates a non-linear transformation that helps the network learn complex patterns.</p>
            
            <h3>Deep Learning:</h3>
            <p>Neural networks with many hidden layers are called "deep" neural networks. Deep learning has revolutionized AI by enabling:</p>
            <p>• Image recognition (computer vision)</p>
            <p>• Natural language processing</p>
            <p>• Speech recognition</p>
            <p>• Game playing (AlphaGo)</p>
            
            <h3>Training Neural Networks:</h3>
            <p>Networks learn through a process called backpropagation, where errors are calculated and weights are adjusted to reduce those errors. This is done repeatedly until the network performs well.</p>
        `
    },
    'training': {
        title: 'Training and Testing',
        content: `
            <h3>Training vs Testing</h3>
            <p>To build effective AI models, we must carefully split our data and evaluation process.</p>
            
            <h3>The Training Set:</h3>
            <p>This is the data the model learns from. The algorithm uses this data to adjust its parameters and discover patterns. Typically 60-80% of your data goes here.</p>
            
            <h3>The Testing Set:</h3>
            <p>This is held back and used to evaluate how well the model performs on unseen data. Typically 20-40% of your data. It answers: "Will this work in the real world?"</p>
            
            <h3>The Validation Set:</h3>
            <p>A subset used during training to tune hyperparameters (settings that control learning). Helps prevent overfitting.</p>
            
            <h3>Overfitting vs Underfitting:</h3>
            <p><strong>Overfitting:</strong> Model memorizes training data too well but fails on new data. Like memorizing answers instead of learning concepts.</p>
            <p><strong>Underfitting:</strong> Model is too simple and can't capture patterns. Like studying but not learning enough.</p>
            <p><strong>Sweet Spot:</strong> A model that generalizes well - performs well on both training and unseen data.</p>
            
            <h3>Key Metrics:</h3>
            <p>• <strong>Accuracy:</strong> Percentage of correct predictions</p>
            <p>• <strong>Precision:</strong> When it predicts positive, how often is it right?</p>
            <p>• <strong>Recall:</strong> Of all actual positives, how many did it catch?</p>
            <p>• <strong>F1 Score:</strong> Balance between precision and recall</p>
        `
    }
};

// Quiz questions
const quizQuestions = [
    {
        question: 'What does AI stand for?',
        options: [
            'Advanced Internet',
            'Artificial Intelligence',
            'Automated Integration',
            'Automated Intelligence'
        ],
        correct: 1,
        difficulty: 'beginner'
    },
    {
        question: 'Which type of learning uses labeled data?',
        options: [
            'Unsupervised Learning',
            'Reinforcement Learning',
            'Supervised Learning',
            'Passive Learning'
        ],
        correct: 2,
        difficulty: 'beginner'
    },
    {
        question: 'What is overfitting?',
        options: [
            'Model performs well on training but poorly on new data',
            'Model performs poorly on all data',
            'Model has too few parameters',
            'Model is too simple'
        ],
        correct: 0,
        difficulty: 'intermediate'
    },
    {
        question: 'What are the basic components of a neural network?',
        options: [
            'Only input and output layers',
            'Input, hidden, and output layers',
            'Just neurons',
            'Weights only'
        ],
        correct: 1,
        difficulty: 'intermediate'
    },
    {
        question: 'What is the primary purpose of the test set?',
        options: [
            'To train the model',
            'To evaluate performance on unseen data',
            'To tune hyperparameters',
            'To collect more data'
        ],
        correct: 1,
        difficulty: 'beginner'
    },
    {
        question: 'Which algorithm is inspired by how the brain works?',
        options: [
            'Linear Regression',
            'Decision Trees',
            'Neural Networks',
            'K-Means'
        ],
        correct: 2,
        difficulty: 'beginner'
    }
];

// State management
let userProgress = {
    lessonsCompleted: [],
    quizScores: [],
    totalPoints: 0
};

let currentQuiz = {
    questions: [],
    currentQuestion: 0,
    score: 0,
    answers: []
};

// Load progress from localStorage
function loadProgress() {
    const saved = localStorage.getItem('mindmeldProgress');
    if (saved) {
        userProgress = JSON.parse(saved);
    }
}

// Save progress to localStorage
function saveProgress() {
    localStorage.setItem('mindmeldProgress', JSON.stringify(userProgress));
}

// Tab switching
function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // Deactivate all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(tabName).classList.add('active');

    // Activate selected button
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

    // Handle special cases
    if (tabName === 'visualize') {
        updateVisualization();
    }
    if (tabName === 'progress') {
        updateProgressDisplay();
    }
}

// Tab button event listeners
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        switchTab(e.target.dataset.tab);
    });
});

// Lesson modal functions
function showLesson(lessonId) {
    const lesson = lessons[lessonId];
    if (!lesson) return;

    const modal = document.getElementById('lessonModal');
    const body = document.getElementById('lessonBody');
    body.innerHTML = lesson.content;
    modal.classList.add('show');

    // Mark lesson as completed
    if (!userProgress.lessonsCompleted.includes(lessonId)) {
        userProgress.lessonsCompleted.push(lessonId);
        userProgress.totalPoints += 10;
        saveProgress();
    }
}

function closeLessonModal() {
    document.getElementById('lessonModal').classList.remove('show');
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('lessonModal');
    if (e.target === modal) {
        closeLessonModal();
    }
});

// Quiz functions
function startQuiz(difficulty) {
    // Filter questions by difficulty
    let questions = quizQuestions;
    if (difficulty === 'beginner') {
        questions = quizQuestions.filter(q => q.difficulty === 'beginner');
    }

    currentQuiz = {
        questions: questions,
        currentQuestion: 0,
        score: 0,
        answers: []
    };

    displayQuizQuestion();
}

function displayQuizQuestion() {
    const container = document.getElementById('quizContainer');
    const question = currentQuiz.questions[currentQuiz.currentQuestion];

    if (!question) {
        showQuizResults();
        return;
    }

    let html = `
        <div class="quiz-question">
            <h4>Question ${currentQuiz.currentQuestion + 1} of ${currentQuiz.questions.length}</h4>
            <h4>${question.question}</h4>
            <div class="quiz-options">
    `;

    question.options.forEach((option, index) => {
        html += `
            <div class="quiz-option" onclick="selectAnswer(${index}, this)">
                ${option}
            </div>
        `;
    });

    html += `
            </div>
            <button class="btn btn-primary" style="margin-top: 1.5rem;" onclick="nextQuizQuestion()" id="nextBtn" disabled>
                Next Question
            </button>
        </div>
    `;

    container.innerHTML = html;
    document.getElementById('quizResults').classList.add('hidden');
}

function selectAnswer(index, element) {
    const question = currentQuiz.questions[currentQuiz.currentQuestion];
    const options = document.querySelectorAll('.quiz-option');

    // Remove previous selection
    options.forEach(opt => opt.classList.remove('selected'));

    // Mark answer
    currentQuiz.answers[currentQuiz.currentQuestion] = index;
    element.classList.add('selected');

    // Enable next button
    document.getElementById('nextBtn').disabled = false;
}

function nextQuizQuestion() {
    const question = currentQuiz.questions[currentQuiz.currentQuestion];
    const selected = currentQuiz.answers[currentQuiz.currentQuestion];

    if (selected === undefined) return;

    // Check if correct
    if (selected === question.correct) {
        currentQuiz.score++;
    }

    currentQuiz.currentQuestion++;

    if (currentQuiz.currentQuestion < currentQuiz.questions.length) {
        displayQuizQuestion();
    } else {
        showQuizResults();
    }
}

function showQuizResults() {
    const percentage = Math.round((currentQuiz.score / currentQuiz.questions.length) * 100);
    const points = currentQuiz.score * 10;

    userProgress.quizScores.push(percentage);
    userProgress.totalPoints += points;
    saveProgress();

    const resultsHtml = `
        <div class="quiz-results">
            <h3>Quiz Complete! 🎉</h3>
            <p style="font-size: 1.5rem; margin-bottom: 1rem;">You scored <strong>${currentQuiz.score} out of ${currentQuiz.questions.length}</strong></p>
            <p style="font-size: 2rem; color: var(--primary); margin-bottom: 1.5rem;">${percentage}%</p>
            <p style="color: var(--text-secondary); margin-bottom: 2rem;">You earned ${points} points! 🏆</p>
            <button class="btn btn-primary" onclick="switchTab('learn')">Back to Lessons</button>
            <button class="btn btn-secondary" style="margin-left: 0.5rem;" onclick="switchTab('quiz')">Try Another Quiz</button>
        </div>
    `;

    document.getElementById('quizResults').innerHTML = resultsHtml;
    document.getElementById('quizResults').classList.remove('hidden');
    document.getElementById('quizContainer').innerHTML = '';
}

// Neural Network Visualization
function updateVisualization() {
    const layerSize = parseInt(document.getElementById('layerSize').value);
    document.getElementById('sizeDisplay').textContent = layerSize;
    drawNetwork(layerSize);
}

function drawNetwork(layerSize) {
    const canvas = document.getElementById('networkCanvas');
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, width, height);

    const layers = 4;
    const layerWidth = width / (layers + 1);
    const neurons = [];

    // Create neural network structure
    for (let l = 0; l < layers; l++) {
        neurons[l] = [];
        const spacing = height / (layerSize + 1);
        for (let n = 0; n < layerSize; n++) {
            neurons[l][n] = {
                x: (l + 1) * layerWidth,
                y: (n + 1) * spacing
            };
        }
    }

    // Draw connections
    for (let l = 0; l < layers - 1; l++) {
        for (let n1 = 0; n1 < layerSize; n1++) {
            for (let n2 = 0; n2 < layerSize; n2++) {
                const strength = Math.random();
                ctx.strokeStyle = `rgba(99, 102, 241, ${strength * 0.6})`;
                ctx.lineWidth = strength * 2;
                ctx.beginPath();
                ctx.moveTo(neurons[l][n1].x, neurons[l][n1].y);
                ctx.lineTo(neurons[l + 1][n2].x, neurons[l + 1][n2].y);
                ctx.stroke();
            }
        }
    }

    // Draw neurons
    for (let l = 0; l < layers; l++) {
        for (let n = 0; n < layerSize; n++) {
            const neuron = neurons[l][n];
            const gradient = ctx.createRadialGradient(neuron.x, neuron.y, 0, neuron.x, neuron.y, 8);
            gradient.addColorStop(0, '#6366f1');
            gradient.addColorStop(1, '#4f46e5');
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(neuron.x, neuron.y, 8, 0, Math.PI * 2);
            ctx.fill();

            // Add glow effect
            ctx.strokeStyle = 'rgba(99, 102, 241, 0.3)';
            ctx.lineWidth = 3;
            ctx.stroke();
        }
    }

    // Add labels
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Input', layerWidth / 2, height - 10);
    ctx.fillText('Hidden 1', layerWidth * 1.5, height - 10);
    ctx.fillText('Hidden 2', layerWidth * 2.5, height - 10);
    ctx.fillText('Output', layerWidth * 3.5, height - 10);
}

function animateNetwork() {
    const layerSize = parseInt(document.getElementById('layerSize').value);
    const canvas = document.getElementById('networkCanvas');
    const ctx = canvas.getContext('2d');
    let frame = 0;

    function animate() {
        frame++;
        
        // Clear and redraw
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw pulsing animation
        const layers = 4;
        const layerWidth = canvas.width / (layers + 1);
        
        for (let l = 0; l < layers; l++) {
            const spacing = canvas.height / (layerSize + 1);
            for (let n = 0; n < layerSize; n++) {
                const x = (l + 1) * layerWidth;
                const y = (n + 1) * spacing;
                
                const pulse = Math.sin(frame * 0.05 + l + n) * 5 + 10;
                const gradient = ctx.createRadialGradient(x, y, 0, x, y, pulse);
                gradient.addColorStop(0, '#ec4899');
                gradient.addColorStop(1, '#6366f1');
                
                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(x, y, pulse, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        if (frame < 60) {
            requestAnimationFrame(animate);
        } else {
            updateVisualization();
        }
    }

    animate();
}

// Progress Display
function updateProgressDisplay() {
    document.getElementById('lessonsCompleted').textContent = userProgress.lessonsCompleted.length;
    
    const avgScore = userProgress.quizScores.length > 0 
        ? Math.round(userProgress.quizScores.reduce((a, b) => a + b, 0) / userProgress.quizScores.length)
        : 0;
    
    document.getElementById('quizScore').textContent = avgScore + '%';
    document.getElementById('totalPoints').textContent = userProgress.totalPoints;
}

function resetProgress() {
    if (confirm('Are you sure you want to reset your progress? This cannot be undone.')) {
        userProgress = {
            lessonsCompleted: [],
            quizScores: [],
            totalPoints: 0
        };
        saveProgress();
        updateProgressDisplay();
        alert('Progress reset!');
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadProgress();
    updateProgressDisplay();
});