// Array to store study topics
const topics = ["JavaScript Basics", "HTML & CSS"];

// Get DOM elements
const topicInput = document.getElementById("topicInput");
const addButton = document.getElementById("addButton");
const topicList = document.getElementById("topicList");
const message = document.getElementById("message");

// Function to display topics
function displayTopics() {
    topicList.innerHTML = "";
    
    // Loop through topics array
    for (let i = 0; i < topics.length; i++) {
        const listItem = document.createElement("li");
        listItem.textContent = topics[i];
        topicList.appendChild(listItem);
    }
}

// Function to add a new topic
function addTopic() {
    const inputText = topicInput.value.trim();
    
    // Check if input is empty
    if (inputText === "") {
        message.textContent = "Please enter a study topic.";
        return;
    }
    
    // Add topic to array
    topics.push(inputText);
    
    // Clear input and message
    topicInput.value = "";
    message.textContent = "";
    
    // Display updated topics
    displayTopics();
}

// Function to clear message when user starts typing
function clearMessage() {
    message.textContent = "";
}

// Add event listener to button
addButton.addEventListener("click", addTopic);

// Add event listener to clear message on input
topicInput.addEventListener("input", clearMessage);

// Display initial topics on page load
displayTopics();