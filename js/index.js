// ============================================
// Home Page Functionality
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    loadRecentPolls();
});

function loadRecentPolls() {
    const polls = pollStorage.getAllPolls();
    const recentPolls = polls
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 6);

    const grid = document.getElementById('recentPollsGrid');
    
    if (!grid) return;

    if (recentPolls.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-secondary);">
                <i class="fas fa-inbox" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <p>No polls yet. Create your first poll to get started!</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = recentPolls.map(poll => createPollCard(poll)).join('');
    
    // Add click handlers
    grid.querySelectorAll('.poll-card').forEach(card => {
        card.addEventListener('click', function() {
            const pollId = this.dataset.pollId;
            window.location.href = `view-poll.html?id=${pollId}`;
        });
    });
}

function createPollCard(poll) {
    const stats = pollStorage.getPollStats(poll.id);
    const totalVotes = stats ? stats.totalVotes : 0;
    
    return `
        <div class="poll-card" data-poll-id="${poll.id}">
            <div class="poll-card-header">
                <span class="poll-category">${poll.category}</span>
            </div>
            <h3 class="poll-title">${escapeHtml(poll.title)}</h3>
            ${poll.description ? `<p class="poll-description">${escapeHtml(poll.description)}</p>` : ''}
            <div class="poll-stats">
                <div class="poll-stat">
                    <i class="fas fa-vote-yea"></i>
                    <span>${totalVotes} vote${totalVotes !== 1 ? 's' : ''}</span>
                </div>
                <div class="poll-stat">
                    <i class="fas fa-clock"></i>
                    <span>${utils.formatDate(poll.createdAt)}</span>
                </div>
            </div>
        </div>
    `;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
