// ============================================
// View Poll Page Functionality
// ============================================

let currentPoll = null;
let hasVoted = false;

document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const pollId = urlParams.get('id');

    if (!pollId) {
        utils.showNotification('Poll not found', 'error');
        setTimeout(() => {
            window.location.href = 'polls.html';
        }, 2000);
        return;
    }

    loadPoll(pollId);
});

function loadPoll(pollId) {
    currentPoll = pollStorage.getPollById(pollId);

    if (!currentPoll) {
        utils.showNotification('Poll not found', 'error');
        setTimeout(() => {
            window.location.href = 'polls.html';
        }, 2000);
        return;
    }

    // Check if user has already voted
    hasVoted = pollStorage.hasVoted(pollId);

    displayPoll();
    
    if (hasVoted || currentPoll.showResults) {
        showResults();
    }
}

function displayPoll() {
    const container = document.getElementById('pollDetailCard');
    if (!container) return;

    const stats = pollStorage.getPollStats(currentPoll.id);
    const totalVotes = stats ? stats.totalVotes : 0;

    container.innerHTML = `
        <div class="poll-card-header" style="margin-bottom: 1rem;">
            <span class="poll-category">${currentPoll.category}</span>
        </div>
        <h2 class="poll-title" style="font-size: 2rem; margin-bottom: 1rem;">${escapeHtml(currentPoll.title)}</h2>
        ${currentPoll.description ? `<p class="poll-description" style="margin-bottom: 1.5rem; font-size: 1.1rem;">${escapeHtml(currentPoll.description)}</p>` : ''}
        
        <div class="poll-options-list" id="pollOptionsList">
            ${currentPoll.options.map((option, index) => `
                <div class="poll-option" data-option-index="${index}">
                    <input 
                        type="${currentPoll.allowMultiple ? 'checkbox' : 'radio'}" 
                        name="pollOption" 
                        value="${index}" 
                        id="option${index}"
                        ${hasVoted ? 'disabled' : ''}
                    >
                    <label for="option${index}" class="poll-option-label">${escapeHtml(option)}</label>
                </div>
            `).join('')}
        </div>

        <div style="margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid var(--border-color);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                <div>
                    <strong>Total Votes:</strong> ${totalVotes}
                </div>
                ${hasVoted ? '<span style="color: var(--success-color);"><i class="fas fa-check-circle"></i> You have voted</span>' : ''}
            </div>
            
            ${!hasVoted ? `
                <button class="btn btn-primary" onclick="submitVote()" style="width: 100%;">
                    <i class="fas fa-check"></i> Submit Vote
                </button>
            ` : ''}
        </div>
    `;

    // Add click handlers for options
    if (!hasVoted) {
        container.querySelectorAll('.poll-option').forEach(option => {
            option.addEventListener('click', function(e) {
                if (e.target.type === 'checkbox' || e.target.type === 'radio') return;
                
                const input = this.querySelector('input');
                if (input.type === 'checkbox') {
                    input.checked = !input.checked;
                } else {
                    input.checked = true;
                }
            });
        });
    }
}

function submitVote() {
    if (!currentPoll) return;

    // Get selected options
    const selectedInputs = document.querySelectorAll('input[name="pollOption"]:checked');
    
    if (selectedInputs.length === 0) {
        utils.showNotification('Please select at least one option', 'error');
        return;
    }

    // Check if email is required
    let email = null;
    if (currentPoll.requireEmail) {
        email = prompt('Please enter your email address:');
        if (!email) {
            utils.showNotification('Email is required to vote', 'error');
            return;
        }
        if (!utils.validateEmail(email)) {
            utils.showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Check if this email has already voted
        if (pollStorage.hasVoted(currentPoll.id, email)) {
            utils.showNotification('You have already voted with this email', 'error');
            return;
        }
    }

    // Get selected option indices
    const selectedIndices = Array.from(selectedInputs).map(input => parseInt(input.value));
    
    // Save vote
    if (currentPoll.allowMultiple) {
        selectedIndices.forEach(index => {
            pollStorage.saveVote(currentPoll.id, index, email);
        });
    } else {
        pollStorage.saveVote(currentPoll.id, selectedIndices[0], email);
    }

    hasVoted = true;
    utils.showNotification('Your vote has been recorded!', 'success');
    
    // Refresh display
    displayPoll();
    
    // Show results if enabled
    if (currentPoll.showResults) {
        setTimeout(() => {
            showResults();
        }, 500);
    }
}

function showResults() {
    const stats = pollStorage.getPollStats(currentPoll.id);
    if (!stats) return;

    const resultsContainer = document.getElementById('resultsContainer');
    const pollResults = document.getElementById('pollResults');
    
    if (!resultsContainer || !pollResults) return;

    resultsContainer.innerHTML = currentPoll.options.map((option, index) => {
        const votes = stats.optionVotes[index];
        const percentage = stats.percentages[index];
        
        return `
            <div class="result-item">
                <div class="result-label">
                    <span>${escapeHtml(option)}</span>
                    <span class="result-percentage">${percentage}% (${votes} vote${votes !== 1 ? 's' : ''})</span>
                </div>
                <div class="result-bar-container">
                    <div class="result-bar" style="width: ${percentage}%">
                        ${percentage > 5 ? `${percentage}%` : ''}
                    </div>
                </div>
            </div>
        `;
    }).join('');

    pollResults.style.display = 'block';
    pollResults.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
