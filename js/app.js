/**
 * Main Application Logic for AI Rental Pricing Tool
 */

(function() {
    'use strict';

    // State
    let currentView = 'queue';
    let currentTaskId = 1;
    let map = null;
    let markers = [];
    let currentPrice = 0;
    let removedComparables = new Set();
    let activeProperty = null;
    let activeComparables = [];

    // ============ INITIALIZATION ============

    function formatINR(n) {
        return '₹' + Number(n).toLocaleString('en-IN');
    }

    function init() {
        renderTaskQueue();
        setupNavigation();
        setupEventListeners();
        setupFilters();
    }

    // ============ NAVIGATION ============

    function setupNavigation() {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const view = link.dataset.view;
                switchView(view);
            });
        });
    }

    function switchView(view) {
        currentView = view;

        // Update nav links
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        document.querySelector(`[data-view="${view}"]`).classList.add('active');

        // Update views
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        document.getElementById(`view-${view}`).classList.add('active');

        // Initialize workspace if switching to it
        if (view === 'workspace') {
            initWorkspace();
        }
    }

    // ============ FILTERS ============

    function setupFilters() {
        document.getElementById('filter-region').addEventListener('change', applyFilters);
        document.getElementById('filter-type').addEventListener('change', applyFilters);
        document.getElementById('filter-priority').addEventListener('change', applyFilters);
    }

    function applyFilters() {
        const regionFilter = document.getElementById('filter-region').value;
        const typeFilter = document.getElementById('filter-type').value;
        const priorityFilter = document.getElementById('filter-priority').value;

        let filtered = MockData.tasks;

        if (regionFilter) {
            filtered = filtered.filter(t => t.region === regionFilter);
        }
        if (typeFilter) {
            filtered = filtered.filter(t => t.taskType === typeFilter);
        }
        if (priorityFilter) {
            filtered = filtered.filter(t => t.priority === priorityFilter);
        }

        renderTaskTable(filtered);
        updateStats(filtered);
    }

    function updateStats(tasks) {
        const pending = tasks.filter(t => t.status === 'pending').length;
        const inProgress = tasks.filter(t => t.status === 'in-progress').length;
        document.getElementById('stat-pending').textContent = pending;
        document.getElementById('stat-inprogress').textContent = inProgress;
    }

    // ============ TASK QUEUE ============

    function renderTaskQueue() {
        renderTaskTable(MockData.tasks);
    }

    function renderTaskTable(tasks) {
        const tbody = document.getElementById('task-table-body');

        if (tasks.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="8" style="text-align: center; padding: 40px; color: var(--gray-400);">
                        <i class="fas fa-filter" style="font-size: 24px; margin-bottom: 8px; display: block;"></i>
                        No tasks match the selected filters.
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = tasks.map(task => `
            <tr>
                <td>
                    <div style="font-weight: 500;">${task.address}</div>
                    <div style="font-size: 12px; color: var(--gray-400);">${task.postcode}</div>
                </td>
                <td>${task.type}</td>
                <td>${task.bedrooms}</td>
                <td><span class="badge badge-${task.taskType}">${task.taskType === 'new' ? 'New Listing' : 'Rent Review'}</span></td>
                <td><span class="badge badge-${task.priority}">${capitalize(task.priority)}</span></td>
                <td>${formatDate(task.dueDate)}</td>
                <td><span class="badge badge-${task.status === 'pending' ? 'pending' : 'progress'}">${task.status === 'pending' ? 'Pending' : 'In Progress'}</span></td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="openPricing(${task.id})">
                        <i class="fas fa-arrow-right"></i> Price
                    </button>
                </td>
            </tr>
        `).join('');
    }

    // ============ WORKSPACE ============

    function loadPropertyData(taskId) {
        const property = MockData.properties[taskId];
        if (!property) return false;

        activeProperty = property;
        currentPrice = property.price.price;
        removedComparables = new Set();

        // Load comparables for this property
        activeComparables = property.comparables.map(cId => MockData.allComparables[cId]).filter(Boolean);

        return true;
    }

    function initWorkspace() {
        if (!activeProperty) {
            loadPropertyData(currentTaskId);
        }
        renderPropertyDetails();
        renderLocationScores();
        renderPriceRecommendation();
        renderComparables();
        renderExplanation();
        renderFeedbackForm();
        initChat();
        setTimeout(initMap, 100);
    }

    function renderPropertyDetails() {
        const prop = activeProperty;
        document.getElementById('property-details').innerHTML = `
            <div class="property-image">
                <i class="fas fa-home"></i>
            </div>
            <div class="property-address">${prop.address}</div>
            <div class="property-postcode">${prop.area} • ${prop.postcode}</div>
            <div class="property-attributes">
                <div class="prop-attr">
                    <i class="fas fa-bed"></i>
                    <span><span class="attr-value">${prop.bedrooms}</span> Beds</span>
                </div>
                <div class="prop-attr">
                    <i class="fas fa-bath"></i>
                    <span><span class="attr-value">${prop.bathrooms}</span> Baths</span>
                </div>
                <div class="prop-attr">
                    <i class="fas fa-ruler-combined"></i>
                    <span><span class="attr-value">${prop.sqft}</span> sq ft</span>
                </div>
                <div class="prop-attr">
                    <i class="fas fa-home"></i>
                    <span class="attr-value">${prop.type}</span>
                </div>
                <div class="prop-attr">
                    <i class="fas fa-leaf"></i>
                    <span>EPC <span class="attr-value">${prop.epc}</span></span>
                </div>
                <div class="prop-attr">
                    <i class="fas fa-star"></i>
                    <span class="attr-value">${prop.condition}</span>
                </div>
                <div class="prop-attr">
                    <i class="fas fa-car"></i>
                    <span>Parking: <span class="attr-value">${prop.parking}</span></span>
                </div>
                <div class="prop-attr">
                    <i class="fas fa-tree"></i>
                    <span>Garden: <span class="attr-value">${prop.garden}</span></span>
                </div>
            </div>
        `;
    }

    function renderLocationScores() {
        const scores = activeProperty.locationScores;
        const container = document.getElementById('location-scores');

        const scoreHTML = Object.entries(scores).map(([key, data]) => {
            const percent = (data.score / data.max) * 100;
            const colorClass = percent >= 80 ? 'score-excellent' :
                             percent >= 60 ? 'score-good' :
                             percent >= 40 ? 'score-average' : 'score-poor';
            const label = formatScoreLabel(key);

            return `
                <div class="score-item ${colorClass}">
                    <span class="score-label">${label}</span>
                    <div class="score-bar">
                        <div class="score-bar-fill" style="width: ${percent}%"></div>
                    </div>
                    <span class="score-value">${data.score}/${data.max}</span>
                </div>
            `;
        }).join('');

        container.innerHTML = `
            <h3>Location Intelligence</h3>
            ${scoreHTML}
        `;
    }

    function renderPriceRecommendation() {
        const rec = activeProperty.price;
        document.getElementById('price-recommendation').innerHTML = `
            <div class="price-label">AI Recommended Price</div>
            <div class="price-value" id="display-price">${formatINR(currentPrice)}<span class="price-suffix">/month</span></div>
            <div class="price-range">Range: ${formatINR(rec.low)} – ${formatINR(rec.high)}</div>
            <div class="price-confidence confidence-${rec.confidence}">
                <i class="fas fa-check-circle"></i>
                Confidence: ${capitalize(rec.confidence)} • Based on ${rec.basedOn} comparables
            </div>
        `;
    }

    function renderComparables() {
        const container = document.getElementById('comparables-list');
        const visibleComps = activeComparables.filter(c => !removedComparables.has(c.id));

        if (visibleComps.length === 0) {
            container.innerHTML = `<div class="empty-state"><i class="fas fa-home"></i><p>No comparables to display.</p></div>`;
            return;
        }

        container.innerHTML = visibleComps.map((comp, idx) => `
            <div class="comparable-card" id="comparable-${comp.id}">
                <div class="comparable-header">
                    <div>
                        <div class="comparable-address">#${idx + 1} ${comp.address}</div>
                        <div style="font-size: 12px; color: var(--gray-400);">${comp.postcode} • ${comp.distance} miles away</div>
                    </div>
                    <span class="comparable-similarity">${comp.similarity}%</span>
                </div>
                <div class="comparable-details">
                    <span><i class="fas fa-bed"></i> ${comp.bedrooms} bed</span>
                    <span><i class="fas fa-ruler-combined"></i> ${comp.sqft} sq ft</span>
                    <span><i class="fas fa-leaf"></i> EPC ${comp.epc}</span>
                    <span><i class="fas fa-home"></i> ${comp.type}</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span class="comparable-rent">${formatINR(comp.rent)}<span class="price-suffix">/month</span></span>
                    <span class="comparable-date">Let: ${formatDate(comp.letDate)}</span>
                </div>
                <div class="comparable-diff">
                    ${comp.diffs.map(d => `<span class="diff-tag diff-${d.type}">${d.label}</span>`).join('')}
                </div>
                <div class="comparable-actions">
                    <button class="btn btn-sm btn-outline" onclick="askAboutComparable(${comp.id})">
                        <i class="fas fa-question-circle"></i> Ask AI
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="removeComparable(${comp.id})">
                        <i class="fas fa-times"></i> Remove
                    </button>
                </div>
            </div>
        `).join('');
    }

    function renderExplanation() {
        const factors = activeProperty.factors;
        const container = document.getElementById('waterfall-chart');

        // Find max absolute value among non-base factors for scaling
        const maxAbs = Math.max(...factors.filter(f => f.type !== 'base').map(f => Math.abs(f.value)), 1);

        container.innerHTML = `
            <div style="position: relative;">
                ${factors.map(f => {
                    if (f.type === 'base') {
                        return `
                            <div class="waterfall-item">
                                <span class="waterfall-label">${f.label}</span>
                                <div class="waterfall-bar-container">
                                    <div class="waterfall-bar waterfall-base" style="width: 45%;">${formatINR(f.value)}</div>
                                </div>
                            </div>
                        `;
                    }
                    const width = Math.max(8, Math.min((Math.abs(f.value) / maxAbs) * 40, 40));
                    const sign = f.value > 0 ? '+' : '−';
                    return `
                        <div class="waterfall-item">
                            <span class="waterfall-label">${f.label}</span>
                            <div class="waterfall-bar-container">
                                <div class="waterfall-center-line"></div>
                                <div class="waterfall-bar waterfall-${f.type}" style="width: ${width}%;">${sign}₹${Math.abs(f.value).toLocaleString('en-IN')}</div>
                            </div>
                        </div>
                    `;
                }).join('')}
                <div class="waterfall-item" style="background: var(--primary-light); border: 1px solid var(--primary);">
                    <span class="waterfall-label" style="font-weight: 700;">Final Price</span>
                    <div class="waterfall-bar-container">
                        <div class="waterfall-bar" style="background: var(--primary); left: 10%; width: 55%;">${formatINR(currentPrice)}/month</div>
                    </div>
                </div>
            </div>
        `;
    }

    function renderFeedbackForm() {
        document.getElementById('feedback-form').innerHTML = `
            <div class="form-row">
                <div class="form-group">
                    <label class="form-label">AI Suggested Price</label>
                    <input type="text" class="form-input" value="${formatINR(currentPrice)}/month" disabled>
                </div>
                <div class="form-group">
                    <label class="form-label">Your Final Price (₹/month)</label>
                    <input type="number" class="form-input" id="final-price-input" value="${currentPrice}" min="5000" max="1000000" step="500">
                </div>
            </div>
            <div class="variance-display" id="variance-display">
                <span class="variance-label">Variance from AI recommendation</span>
                <div class="variance-value variance-neutral" id="variance-value">₹0 (0%)</div>
            </div>
            <div class="form-group">
                <label class="form-label">Reason for Override (if applicable)</label>
                <select class="form-select" id="override-reason">
                    <option value="">— No override, accepting AI price —</option>
                    <option value="local">Local knowledge</option>
                    <option value="market">Market conditions</option>
                    <option value="condition">Property condition</option>
                    <option value="tenant">Tenant demand</option>
                    <option value="other">Other</option>
                </select>
            </div>
            <div class="form-group">
                <label class="form-label">Additional Notes (optional)</label>
                <textarea class="form-input" id="feedback-notes" placeholder="Any additional context or reasoning..."></textarea>
            </div>
            <div class="form-group">
                <label class="form-label">Your Confidence in This Price</label>
                <div style="display: flex; gap: 8px;">
                    <button class="btn btn-outline confidence-btn" data-conf="high" onclick="selectConfidence('high')">
                        <i class="fas fa-check-circle"></i> High
                    </button>
                    <button class="btn btn-outline confidence-btn" data-conf="medium" onclick="selectConfidence('medium')">
                        <i class="fas fa-minus-circle"></i> Medium
                    </button>
                    <button class="btn btn-outline confidence-btn" data-conf="low" onclick="selectConfidence('low')">
                        <i class="fas fa-exclamation-circle"></i> Low
                    </button>
                </div>
            </div>
            <div style="display: flex; gap: 12px; margin-top: 20px;">
                <button class="btn btn-primary" onclick="submitPricing()" style="flex: 1;">
                    <i class="fas fa-check"></i> Submit Final Price
                </button>
                <button class="btn btn-outline" onclick="resetPricing()">
                    <i class="fas fa-undo"></i> Reset
                </button>
            </div>
        `;

        // Setup price input listener
        setTimeout(() => {
            const input = document.getElementById('final-price-input');
            if (input) {
                input.addEventListener('input', updateVariance);
            }
        }, 50);
    }

    // ============ MAP ============

    function initMap() {
        const mapEl = document.getElementById('map');
        if (!mapEl) return;

        if (map) {
            map.remove();
            map = null;
        }
        markers = [];

        const prop = activeProperty;
        map = L.map('map').setView([prop.lat, prop.lng], 14);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);

        // Subject property marker (blue)
        const subjectIcon = L.divIcon({
            className: 'custom-marker',
            html: '<div style="background:#2563eb;width:24px;height:24px;border-radius:50%;border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);"></div>',
            iconSize: [24, 24],
            iconAnchor: [12, 12]
        });

        L.marker([prop.lat, prop.lng], { icon: subjectIcon })
            .addTo(map)
            .bindPopup(`<strong>${prop.address}</strong><br>Subject Property`);

        // Comparable markers (orange)
        const compIcon = L.divIcon({
            className: 'custom-marker',
            html: '<div style="background:#f97316;width:18px;height:18px;border-radius:50%;border:2px solid white;box-shadow:0 2px 4px rgba(0,0,0,0.2);"></div>',
            iconSize: [18, 18],
            iconAnchor: [9, 9]
        });

        activeComparables.forEach(comp => {
            if (!removedComparables.has(comp.id)) {
                const marker = L.marker([comp.lat, comp.lng], { icon: compIcon })
                    .addTo(map)
                    .bindPopup(`<strong>${comp.address}</strong><br>${formatINR(comp.rent)}/month • ${comp.similarity}% match`);
                markers.push(marker);
            }
        });
    }

    // ============ CHAT ============

    function initChat() {
        const messagesContainer = document.getElementById('chat-messages');
        messagesContainer.innerHTML = '';

        // Welcome message
        const welcomeMsg = `👋 Namaste! I'm your AI pricing assistant for <strong>${activeProperty.address}, ${activeProperty.area}</strong>.

<br><br>I've analyzed this property against ${activeComparables.length} comparable properties and local market data. The recommended price is <strong>${formatINR(currentPrice)}/month</strong> with ${activeProperty.price.confidence} confidence.

<br><br>Ask me anything about the pricing, comparables, or local factors.`;

        addChatMessage('ai', welcomeMsg);

        // Suggestions
        renderSuggestions(MockData.chatSuggestions);

        // Setup chat input
        const input = document.getElementById('chat-input');
        const sendBtn = document.getElementById('btn-send-chat');

        // Remove old listeners by cloning
        const newInput = input.cloneNode(true);
        input.parentNode.replaceChild(newInput, input);
        const newBtn = sendBtn.cloneNode(true);
        sendBtn.parentNode.replaceChild(newBtn, sendBtn);

        newInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendChatMessage();
            }
        });

        newBtn.addEventListener('click', sendChatMessage);
    }

    function sendChatMessage() {
        const input = document.getElementById('chat-input');
        const message = input.value.trim();
        if (!message) return;

        // Add user message
        addChatMessage('user', message);
        input.value = '';

        // Show typing indicator
        showTypingIndicator();

        // Simulate AI thinking time
        setTimeout(() => {
            hideTypingIndicator();
            const response = AICopilot.getResponse(message);
            addChatMessage('ai', response.text);
            if (response.followUp) {
                renderSuggestions(response.followUp);
            }

            // Handle side effects (like removing comparable)
            if (message.toLowerCase().includes('remove')) {
                handleRemoveFromChat();
            }
        }, 1200 + Math.random() * 800);
    }

    function addChatMessage(type, content) {
        const container = document.getElementById('chat-messages');
        const div = document.createElement('div');
        div.className = `chat-message`;

        if (type === 'ai') {
            div.innerHTML = `
                <div class="chat-message-ai">
                    <div class="ai-icon"><i class="fas fa-robot"></i> AI Copilot</div>
                    ${content}
                </div>
            `;
        } else {
            div.innerHTML = `<div class="chat-message-user">${escapeHtml(content)}</div>`;
        }

        container.appendChild(div);
        container.scrollTop = container.scrollHeight;
    }

    function showTypingIndicator() {
        const container = document.getElementById('chat-messages');
        const div = document.createElement('div');
        div.className = 'chat-message';
        div.id = 'typing-indicator';
        div.innerHTML = `
            <div class="ai-thinking">
                <div class="spinner"></div>
                AI is thinking...
            </div>
        `;
        container.appendChild(div);
        container.scrollTop = container.scrollHeight;
    }

    function hideTypingIndicator() {
        const el = document.getElementById('typing-indicator');
        if (el) el.remove();
    }

    function renderSuggestions(suggestions) {
        const container = document.getElementById('chat-suggestions');
        container.innerHTML = suggestions.map(s =>
            `<button class="suggestion-chip" onclick="useSuggestion('${escapeAttr(s)}')">${s}</button>`
        ).join('');
    }

    // ============ INTERACTIONS ============

    function handleRemoveFromChat() {
        // Remove last comparable in list that hasn't been removed
        const available = activeComparables.filter(c => !removedComparables.has(c.id));
        if (available.length > 0) {
            const toRemove = available[available.length - 1];
            removedComparables.add(toRemove.id);
            currentPrice += 500;
            renderComparables();
            renderPriceRecommendation();
            updatePriceDisplay();
        }
    }

    function updateVariance() {
        const input = document.getElementById('final-price-input');
        const display = document.getElementById('variance-value');
        if (!input || !display) return;

        const finalPrice = parseInt(input.value) || 0;
        const diff = finalPrice - currentPrice;
        const pct = currentPrice ? ((diff / currentPrice) * 100).toFixed(1) : '0.0';

        let cls = 'variance-neutral';
        let sign = '';
        if (diff > 0) { cls = 'variance-positive'; sign = '+'; }
        if (diff < 0) { cls = 'variance-negative'; }

        display.className = `variance-value ${cls}`;
        display.textContent = `${sign}₹${Math.abs(diff).toLocaleString('en-IN')} (${sign}${pct}%)`;
    }

    function updatePriceDisplay() {
        const el = document.getElementById('display-price');
        if (el) {
            el.innerHTML = `${formatINR(currentPrice)}<span class="price-suffix">/month</span>`;
            el.classList.add('price-updated');
            setTimeout(() => el.classList.remove('price-updated'), 1000);
        }
    }

    // ============ GLOBAL FUNCTIONS ============

    window.openPricing = function(taskId) {
        currentTaskId = taskId;
        activeProperty = null; // Force reload
        loadPropertyData(taskId);
        switchView('workspace');
    };

    window.removeComparable = function(compId) {
        const card = document.getElementById(`comparable-${compId}`);
        if (card) {
            card.classList.add('removing');
            setTimeout(() => {
                removedComparables.add(compId);
                // Recalculate price (simulate)
                currentPrice += 500;
                renderComparables();
                renderPriceRecommendation();
                renderExplanation();
                updatePriceDisplay();
                showToast('Comparable removed. Price recalculated.', 'success');
            }, 300);
        }
    };

    window.askAboutComparable = function(compId) {
        const comp = activeComparables.find(c => c.id === compId);
        if (comp) {
            const input = document.getElementById('chat-input');
            input.value = `Explain why ${comp.address} was selected as a comparable`;
            sendChatMessage();
        }
    };

    window.useSuggestion = function(text) {
        const input = document.getElementById('chat-input');
        input.value = text;
        sendChatMessage();
    };

    window.selectConfidence = function(level) {
        document.querySelectorAll('.confidence-btn').forEach(btn => {
            btn.classList.remove('btn-primary');
            btn.classList.add('btn-outline');
        });
        const selected = document.querySelector(`[data-conf="${level}"]`);
        if (selected) {
            selected.classList.remove('btn-outline');
            selected.classList.add('btn-primary');
        }
    };

    window.submitPricing = function() {
        const finalPrice = document.getElementById('final-price-input')?.value;
        const reason = document.getElementById('override-reason')?.value;
        const notes = document.getElementById('feedback-notes')?.value;

        const formatted = formatINR(parseInt(finalPrice) || 0);
        showToast(`Price submitted: ${formatted}/month. Feedback stored for model improvement.`, 'success');

        // Add confirmation to chat
        addChatMessage('ai', `✅ <strong>Price confirmed at ${formatted}/month.</strong>
            <br><br>Your feedback has been recorded:
            <br>• Override reason: ${reason || 'None (accepted AI price)'}
            <br>• Notes: ${notes || 'None'}
            <br><br>This data will be used to improve future recommendations for properties in this area. Dhanyavaad!`);
    };

    window.resetPricing = function() {
        removedComparables.clear();
        currentPrice = activeProperty.price.price;
        activeComparables = activeProperty.comparables.map(cId => MockData.allComparables[cId]).filter(Boolean);
        renderComparables();
        renderPriceRecommendation();
        renderExplanation();
        renderFeedbackForm();
        showToast('Pricing reset to original recommendation.', 'success');
    };

    // ============ UTILITIES ============

    function capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    function formatDate(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    }

    function formatScoreLabel(key) {
        const labels = {
            schoolQuality: 'Schools',
            transport: 'Transport',
            amenities: 'Amenities',
            noise: 'Quietness',
            floodRisk: 'Flood Safety',
            crime: 'Safety'
        };
        return labels[key] || key;
    }

    function escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    function escapeAttr(str) {
        return str.replace(/'/g, "\\'").replace(/"/g, '&quot;');
    }

    function showToast(message, type = 'default') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i> ${message}`;
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 4000);
    }

    // ============ EVENT LISTENERS ============

    function setupEventListeners() {
        // Add comparable button
        document.getElementById('btn-add-comparable')?.addEventListener('click', () => {
            showToast('In production, this would open a property search to add comparables manually.', 'default');
        });
    }

    // ============ START ============
    document.addEventListener('DOMContentLoaded', init);

})();
