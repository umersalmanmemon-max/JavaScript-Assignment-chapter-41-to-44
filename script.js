// Global variables
let score = 0;
let level = 1;
let todoCount = 0;
let challengeCompleted = false;

// Update score display
function updateScore(points) {
    score += points;
    level = Math.floor(score / 50) + 1;
    document.getElementById('score').textContent = score;
    document.getElementById('level').textContent = level;
}

// Tab functionality
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all tabs and panels
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        
        // Add active class to clicked tab and corresponding panel
        btn.classList.add('active');
        document.getElementById(btn.dataset.tab).classList.add('active');
    });
});

// Chapter 41 Functions
function changeColor41() {
    let box = document.getElementById('demoBox41');
    box.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
    updateCode41();
}

function changeText41() {
    let box = document.getElementById('demoBox41');
    box.innerHTML = `Text changed at ${new Date().toLocaleTimeString()}`;
    updateCode41();
}

function toggleVisibility41() {
    let box = document.getElementById('demoBox41');
    box.style.display = box.style.display === 'none' ? 'flex' : 'none';
    updateCode41();
}

function updateCode41() {
    document.getElementById('code41').textContent = `// Live Example
let box = document.getElementById('demoBox41');
box.style.backgroundColor = '${document.getElementById('demoBox41').style.backgroundColor}';
box.innerHTML = '${document.getElementById('demoBox41').innerHTML.replace(/'/g, "\\'")}';`;
}

// Chapter 42 Functions
function selectFirstCard() {
    let firstCard = document.querySelector('.card');
    firstCard.style.borderColor = '#ffd700';
    firstCard.style.transform = 'scale(1.1)';
    setTimeout(() => {
        firstCard.style.borderColor = 'transparent';
        firstCard.style.transform = 'scale(1)';
    }, 2000);
    updateCode42('first');
}

function selectSpecialCard() {
    let specialCard = document.querySelector('.special');
    specialCard.style.background = 'gold';
    specialCard.innerHTML = '🎉 SELECTED!';
    setTimeout(() => {
        specialCard.style.background = '';
        specialCard.innerHTML = 'Green Special';
    }, 2000);
    updateCode42('special');
}

function selectAllCards() {
    let allCards = document.querySelectorAll('.card');
    allCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.background = `hsl(${index * 90}, 70%, 60%)`;
        }, index * 200);
    });
    setTimeout(() => {
        document.querySelectorAll('.card').forEach(card => {
            card.style.background = '';
        });
    }, 3000);
    updateCode42('all');
}

function updateCode42(type) {
    let code = type === 'first' ? 
        'let firstCard = document.querySelector(\'.card\');' :
        type === 'special' ? 
        'let specialCard = document.querySelector(\'.special\');' :
        'let allCards = document.querySelectorAll(\'.card\');';
    document.getElementById('code42').textContent = `// Live Example\n${code}`;
}

// Chapter 43 Functions
function highlightAllItems() {
    let items = document.querySelectorAll('.item');
    items.forEach(item => {
        item.style.background = 'rgba(102, 126, 234, 0.3)';
        item.style.color = 'white';
    });
    setTimeout(() => {
        document.querySelectorAll('.item').forEach(item => {
            item.style.background = '';
            item.style.color = '';
        });
    }, 3000);
    updateCode43();
}

function removeFirstItem() {
    let items = document.querySelectorAll('.item');
    if (items.length > 0) {
        items[0].remove();
    }
    updateCode43();
}

function addRandomItem() {
    let list = document.getElementById('itemList');
    let newItem = document.createElement('li');
    newItem.className = 'item';
    newItem.textContent = `New Item ${Math.floor(Math.random() * 100)}`;
    list.appendChild(newItem);
    updateCode43();
}

function updateCode43() {
    document.getElementById('code43').textContent = `// Live Example
let items = document.querySelectorAll('.item');
items.forEach((item, index) => {
    item.style.background = 'rgba(102, 126, 234, 0.3)';
});`;
}

// Chapter 44 Functions
function updateProperties() {
    let input = document.getElementById('propertyInput');
    let textValue = document.getElementById('textValue');
    let inputValue = document.getElementById('inputValue');
    let textLength = document.getElementById('textLength');
    
    textValue.textContent = input.textContent;
    inputValue.textContent = input.value;
    textLength.textContent = input.value.length;
    updateCode44();
}

function readAttributes() {
    let input = document.getElementById('propertyInput');
    alert(`Type: ${input.getAttribute('type')}\nPlaceholder: ${input.getAttribute('placeholder')}\nValue: ${input.value}`);
    updateCode44();
}

function updateCode44() {
    let input = document.getElementById('propertyInput');
    document.getElementById('code44').textContent = `// Live Example
let input = document.getElementById('propertyInput');
console.log(input.value); // "${input.value}"
console.log(input.getAttribute('placeholder')); // "${input.getAttribute('placeholder')}"
input.value = 'Updated!';`;
}

// Quiz Functions
function quiz41() {
    showQuiz([
        {
            question: "What method selects element by ID?",
            options: ["document.getElementByClass()", "document.getElementById()", "document.querySelect()", "document.selectId()"],
            correct: 1
        }
    ]);
}

function quiz42() {
    showQuiz([
        {
            question: "Which selects first element matching selector?",
            options: ["querySelectorAll()", "getElementsByClassName()", "querySelector()", "getElementById()"],
            correct: 2
        }
    ]);
}

function quiz43() {
    showQuiz([
        {
            question: "querySelectorAll() returns?",
            options: ["Single element", "NodeList", "Array", "String"],
            correct: 1
        }
    ]);
}

function quiz44() {
    showQuiz([
        {
            question: "To get input value use?",
            options: ["input.innerHTML", "input.value", "input.getText()", "input.textContent"],
            correct: 1
        }
    ]);
}

function showQuiz(questions) {
    const modal = document.getElementById('quizModal');
    const quizContent = document.getElementById('quizContent');
    
    quizContent.innerHTML = `
        <div class="quiz-question">${questions[0].question}</div>
        <div class="quiz-options">
            ${questions[0].options.map((option, index) => 
                `<div class="quiz-option" onclick="checkAnswer(${index}, ${questions[0].correct})">${option}</div>`
            ).join('')}
        </div>
    `;
    modal.style.display = 'block';
}

function checkAnswer(selected, correct) {
    const options = document.querySelectorAll('.quiz-option');
    options.forEach((option, index) => {
        if (index === correct) {
            option.classList.add('correct');
        } else if (index === selected && index !== correct) {
            option.classList.add('wrong');
        }
    });
    
    setTimeout(() => {
        updateScore(10);
        closeQuiz();
        alert('Correct! +10 points 🎉');
    }, 1500);
}

function closeQuiz() {
    document.getElementById('quizModal').style.display = 'none';
}

// Challenge Functions
function addTodo() {
    const input = document.getElementById('todoInput');
    const list = document.getElementById('todoList');
    
    if (input.value.trim()) {
        const li = document.createElement('li');
        li.className = 'todo-item';
        li.innerHTML = `
            <span>${input.value}</span>
            <div>
                <button onclick="toggleTodo(this)" style="background: #10b981; margin-right: 10px;">✓</button>
                <button onclick="deleteTodo(this)" style="background: #ef4444;">✕</button>
            </div>
        `;
        list.appendChild(li);
        input.value = '';
        todoCount++;
        
        if (todoCount >= 5 && !challengeCompleted) {
            setTimeout(() => {
                alert('Challenge Complete! 🎉 +50 points!');
                updateScore(50);
                challengeCompleted = true;
                document.querySelector('.challenge-btn').style.background = '#10b981';
            }, 500);
        }
    }
}

function toggleTodo(btn) {
    const li = btn.closest('.todo-item');
    li.classList.toggle('completed');
}

function deleteTodo(btn) {
    btn.closest('.todo-item').remove();
}

function completeChallenge() {
    if (todoCount >= 5) {
        updateScore(50);
        alert('Challenge Submitted! Excellent work! 🏆');
    } else {
        alert('Complete 5 todo items first! 📝');
    }
}

// Event Listeners
document.getElementById('propertyInput').addEventListener('input', updateProperties);

// Close modal on outside click
window.onclick = function(event) {
    const modal = document.getElementById('quizModal');
    if (event.target === modal) {
        closeQuiz();
    }
}

// Initialize
updateProperties();