// ============================================
// Polls Listing Page Functionality
// ============================================

let allPolls = [];

document.addEventListener('DOMContentLoaded', function() {
    loadAllPolls();
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', filterPolls);
    }

    // Filter functionality
    const categoryFilter = document.getElementById('categoryFilter');
    const sortFilter = document.getElementById('sortFilter');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterPolls);
    }
    
    if (sortFilter) {
        sortFilter.addEventListener('change', filterPolls);
    }
});

function loadAllPolls() {
    allPolls = pollStorage.getAllPolls();
    displayPolls(allPolls);
}

function filterPolls() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const sortBy = document.getElementById('sortFilter').value;

    let filtered = allPolls.filter(poll => {
        const matchesSearch = poll.title.toLowerCase().includes(searchTerm) ||
                            (poll.description && poll.description.toLowerCase().includes(searchTerm));
        const matchesCategory = category === 'all' || poll.category === category;
        return matchesSearch && matchesCategory;
    });

    // Sort polls
    filtered.sort((a, b) => {
        switch(sortBy) {
            case 'recent':
                return new Date(b.createdAt) - new Date(a.createdAt);
            case 'popular':
                const votesA = pollStorage.getPollStats(a.id)?.totalVotes || 0;
                const votesB = pollStorage.getPollStats(b.id)?.totalVotes || 0;
                return votesB - votesA;
            case 'votes':
                const votesA2 = pollStorage.getPollStats(a.id)?.totalVotes || 0;
                const votesB2 = pollStorage.getPollStats(b.id)?.totalVotes || 0;
                return votesB2 - votesA2;
            default:
                return 0;
        }
    });

    displayPolls(filtered);
}

function displayPolls(polls) {
    const grid = document.getElementById('pollsGrid');
    const noPollsMessage = document.getElementById('noPollsMessage');

    if (!grid) return;

    if (polls.length === 0) {
        grid.style.display = 'none';
        if (noPollsMessage) {
            noPollsMessage.style.display = 'block';
        }
        return;
    }

    grid.style.display = 'grid';
    if (noPollsMessage) {
        noPollsMessage.style.display = 'none';
    }

    grid.innerHTML = polls.map(poll => createPollCard(poll)).join('');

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
            ${poll.description ? `<p class="poll-description">${escapeHtml(poll.description.substring(0, 100))}${poll.description.length > 100 ? '...' : ''}</p>` : ''}
            <div class="poll-stats">
                <div class="poll-stat">
                    <i class="fas fa-vote-yea"></i>
                    <span>${totalVotes} vote${totalVotes !== 1 ? 's' : ''}</span>
                </div>
                <div class="poll-stat">
                    <i class="fas fa-list"></i>
                    <span>${poll.options.length} options</span>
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
