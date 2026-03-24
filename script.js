document.addEventListener('DOMContentLoaded', () => {
    const chatWindow = document.getElementById('chat-window');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');

    // Hardcoded responses Dictionary matching basic keywords
    const responses = {
        "hello": "Hi there! How can I help you today?",
        "hi": "Hello! Nice to meet you.",
        "assignment": "Please make sure to complete your assignment by the deadline. Let me know if you need help with a specific part!",
        "college": "College days are the best! Make sure you balance your studies and fun.",
        "friend": "Friends make the college journey unforgettable! Have you caught up with them lately?",
        "friends": "Hanging out with friends in the canteen is a classic college memory.",
        "friendship": "True friendship built in college often lasts a lifetime.",
        "class": "Don't forget to check your schedule. Missing too many classes isn't a great idea!",
        "exam": "Exams can be stressful. Remember to take breaks, stay hydrated, and study with friends!",
        "study": "Group studying is a great way to bond with classmates and learn faster.",
        "canteen": "The college canteen is where some of the best conversations happen over a cup of chai or coffee.",
        "professor": "Professors are there to help! Don't hesitate to ask them questions after class.",
        "late": "Running late again? Better hurry up or you'll miss the attendance!",
        "bye": "Goodbye! Have a great day ahead.",
        "goodbye": "See you later! Take care.",
        "default": "I'm a simple chatbot. Try asking me about 'college', 'friends', 'exams', or 'assignments'!"
    };

    /**
     * Appends a message to the chat window
     * @param {string} text - The message text
     * @param {string} sender - 'bot' or 'user'
     */
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', sender);
        
        const contentDiv = document.createElement('div');
        contentDiv.classList.add('message-content');
        contentDiv.textContent = text;
        
        messageDiv.appendChild(contentDiv);
        chatWindow.appendChild(messageDiv);
        
        // Auto-scroll to bottom of the chat window
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }

    /**
     * Finds the most appropriate response for the user's input
     * @param {string} text - User's input text
     * @returns {string} - Chatbot's response
     */
    function getBotResponse(text) {
        // Clean and lowercase the input
        const cleanText = text.toLowerCase().trim();
        
        // Check if any of our keys are in the user's message
        for (const key in responses) {
            if (key !== 'default' && cleanText.includes(key)) {
                return responses[key];
            }
        }
        
        return responses['default'];
    }

    /**
     * Handles sending the user's message and triggering the bot's response
     */
    function handleSend() {
        const text = userInput.value.trim();
        if (text === '') return;

        // Display user message
        addMessage(text, 'user');
        
        // Clear input field
        userInput.value = '';
        
        // Disable input while "thinking"
        userInput.disabled = true;
        sendBtn.disabled = true;

        // Simulate thinking delay for a more natural conversational feel
        setTimeout(() => {
            const response = getBotResponse(text);
            addMessage(response, 'bot');
            
            // Re-enable input
            userInput.disabled = false;
            sendBtn.disabled = false;
            userInput.focus();
        }, 500); // 500ms delay
    }

    // Event listeners for sending messages
    sendBtn.addEventListener('click', handleSend);

    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    });
});
