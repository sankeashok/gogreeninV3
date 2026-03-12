// Static visitor counter - manually updated
function initVisitorCounter() {
    // Base count from Jan 2026 + estimated daily visitors
    const baseCount = 5000;
    const startDate = new Date('2026-01-01');
    const today = new Date();
    const daysSinceStart = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
    const estimatedDailyVisitors = 10; // Adjust based on actual traffic
    
    const totalCount = baseCount + (daysSinceStart * estimatedDailyVisitors);
    document.getElementById('visitor-count').textContent = totalCount.toLocaleString();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initVisitorCounter);
