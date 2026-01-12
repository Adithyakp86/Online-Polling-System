// ============================================
// Create Poll Page Functionality
// ============================================

let optionCount = 2;

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('pollForm');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }

    // Update remove buttons visibility
    updateRemoveButtons();
});

function addOption() {
    const container = document.getElementById('optionsContainer');
    optionCount++;
    
    const optionItem = document.createElement('div');
    optionItem.className = 'option-item';
    optionItem.innerHTML = `
        <input type="text" class="form-input option-input" placeholder="Option ${optionCount}" required>
        <button type="button" class="btn-icon remove-option" onclick="removeOption(this)">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    container.appendChild(optionItem);
    updateRemoveButtons();
}

function removeOption(button) {
    const container = document.getElementById('optionsContainer');
    if (container.children.length > 2) {
        button.parentElement.remove();
        updateRemoveButtons();
    }
}

function updateRemoveButtons() {
    const container = document.getElementById('optionsContainer');
    const removeButtons = container.querySelectorAll('.remove-option');
    
    removeButtons.forEach(button => {
        if (container.children.length > 2) {
            button.style.display = 'block';
        } else {
            button.style.display = 'none';
        }
    });
}

function handleFormSubmit(e) {
    e.preventDefault();

    const title = document.getElementById('pollTitle').value.trim();
    const description = document.getElementById('pollDescription').value.trim();
    const category = document.getElementById('pollCategory').value;
    const allowMultiple = document.getElementById('allowMultiple').checked;
    const showResults = document.getElementById('showResults').checked;
    const requireEmail = document.getElementById('requireEmail').checked;

    // Get options
    const optionInputs = document.querySelectorAll('.option-input');
    const options = Array.from(optionInputs)
        .map(input => input.value.trim())
        .filter(option => option.length > 0);

    // Validation
    if (!title) {
        utils.showNotification('Please enter a poll title', 'error');
        return;
    }

    if (options.length < 2) {
        utils.showNotification('Please provide at least 2 options', 'error');
        return;
    }

    // Create poll object
    const poll = {
        id: utils.generateId(),
        title,
        description,
        category,
        options,
        allowMultiple,
        showResults,
        requireEmail,
        createdAt: new Date().toISOString(),
        createdBy: 'Anonymous'
    };

    // Save poll
    pollStorage.savePoll(poll);

    // Show success message
    utils.showNotification('Poll created successfully!', 'success');

    // Redirect to view poll page
    setTimeout(() => {
        window.location.href = `view-poll.html?id=${poll.id}`;
    }, 1000);
}
