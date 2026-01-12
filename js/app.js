// ============================================
// Online Polling System - Core Application
// ============================================

// Storage Management
class PollStorage {
    constructor() {
        this.storageKey = 'pollpro_polls';
        this.votesKey = 'pollpro_votes';
    }

    // Get all polls
    getAllPolls() {
        const polls = localStorage.getItem(this.storageKey);
        return polls ? JSON.parse(polls) : [];
    }

    // Save all polls
    saveAllPolls(polls) {
        localStorage.setItem(this.storageKey, JSON.stringify(polls));
    }

    // Get a single poll by ID
    getPollById(id) {
        const polls = this.getAllPolls();
        return polls.find(poll => poll.id === id);
    }

    // Save a new poll
    savePoll(poll) {
        const polls = this.getAllPolls();
        polls.push(poll);
        this.saveAllPolls(polls);
        return poll;
    }

    // Update an existing poll
    updatePoll(id, updatedPoll) {
        const polls = this.getAllPolls();
        const index = polls.findIndex(poll => poll.id === id);
        if (index !== -1) {
            polls[index] = { ...polls[index], ...updatedPoll };
            this.saveAllPolls(polls);
            return polls[index];
        }
        return null;
    }

    // Delete a poll
    deletePoll(id) {
        const polls = this.getAllPolls();
        const filtered = polls.filter(poll => poll.id !== id);
        this.saveAllPolls(filtered);
    }

    // Get votes for a poll
    getVotes(pollId) {
        const votes = localStorage.getItem(this.votesKey);
        const allVotes = votes ? JSON.parse(votes) : {};
        return allVotes[pollId] || [];
    }

    // Save a vote
    saveVote(pollId, optionIndex, email = null) {
        const votes = localStorage.getItem(this.votesKey);
        const allVotes = votes ? JSON.parse(votes) : {};
        
        if (!allVotes[pollId]) {
            allVotes[pollId] = [];
        }

        const vote = {
            optionIndex,
            email,
            timestamp: new Date().toISOString()
        };

        allVotes[pollId].push(vote);
        localStorage.setItem(this.votesKey, JSON.stringify(allVotes));
        return vote;
    }

    // Check if user has voted (by email or IP)
    hasVoted(pollId, email = null) {
        const votes = this.getVotes(pollId);
        if (!email) return votes.length > 0;
        return votes.some(vote => vote.email === email);
    }

    // Get vote statistics for a poll
    getPollStats(pollId) {
        const votes = this.getVotes(pollId);
        const poll = this.getPollById(pollId);
        
        if (!poll) return null;

        const stats = {
            totalVotes: votes.length,
            optionVotes: poll.options.map(() => 0),
            percentages: poll.options.map(() => 0)
        };

        votes.forEach(vote => {
            if (Array.isArray(vote.optionIndex)) {
                vote.optionIndex.forEach(idx => {
                    stats.optionVotes[idx]++;
                });
            } else {
                stats.optionVotes[vote.optionIndex]++;
            }
        });

        if (stats.totalVotes > 0) {
            stats.percentages = stats.optionVotes.map(votes => 
                Math.round((votes / stats.totalVotes) * 100)
            );
        }

        return stats;
    }
}

// Initialize storage instance
const pollStorage = new PollStorage();

// Utility Functions
const utils = {
    // Generate unique ID
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },

    // Format date
    formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diff = now - date;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
        if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
        if (days < 7) return `${days} day${days > 1 ? 's' : ''} ago`;
        
        return date.toLocaleDateString();
    },

    // Show notification
    showNotification(message, type = 'success') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : '#ef4444'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    },

    // Validate email
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
};

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
