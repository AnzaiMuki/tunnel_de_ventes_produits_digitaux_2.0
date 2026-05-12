class Chatbot {
  constructor() {
    this.toggleBtn = document.getElementById('chatbot-toggle');
    this.window = document.getElementById('chatbot-window');
    this.messagesContainer = document.getElementById('chatbot-messages');
    this.input = document.getElementById('chatbot-input');
    this.sendBtn = document.getElementById('chatbot-send');
    this.suggestions = document.querySelectorAll('.sugg-btn');
    this.isProcessing = false;
    this.typingIndicator = null;

    this.responses = {
      "est-ce que ça marche": "Oui, absolument. Les méthodes utilisent uniquement un téléphone et les moyens de paiement locaux comme Mobile Money. Godwill a déjà formé des centaines d’Africains dans toute la zone francophone.",
      "débutant": "Ce programme est conçu pour les débutants complets. Aucune compétence technique requise. Godwill explique chaque étape pas à pas.",
      "temps": "Environ 2 heures par soirée pour les lives. Ensuite, tu avances à ton rythme. Beaucoup d’élèves obtiennent leurs premiers résultats en moins d’une semaine.",
      "paiement": "Tu pourras recevoir des paiements via Mobile Money (MTN, Moov, Orange), Wave, PayPal, ou carte bancaire. Un lien de paiement simple sera configuré.",
      "gratuit": "Oui, 100 % gratuit. Il n’y a aucun frais caché. Des offres complémentaires optionnelles te seront proposées plus tard.",
      "smartphone": "Un smartphone basique suffit. Même un téléphone Android d’entrée de gamme permet de créer et vendre des produits digitaux."
    };

    this.fallbackResponses = [
      "Je n'ai pas encore la réponse, mais Godwill peut t'aider sur WhatsApp. Clique sur l'icône en bas à droite !",
      "Bonne question ! Pour une réponse personnalisée, contacte Godwill via WhatsApp.",
      "Je suis encore en apprentissage. Le mieux est de parler directement à Godwill sur WhatsApp."
    ];

    this.init();
  }

  init() {
    if (!this.toggleBtn || !this.window) return;

    this.loadHistory();
    this.bindEvents();
    if (this.messagesContainer && this.messagesContainer.children.length === 0) {
      this.addMessage('bot', "Salut ! Je suis l'assistant virtuel de Godwill. Pose-moi une question ou choisis un sujet ci-dessous.");
      this.saveHistory();
    }
  }

  bindEvents() {
    this.toggleBtn.addEventListener('click', () => this.toggleWindow());

    this.sendBtn?.addEventListener('click', () => this.handleSend());
    this.input?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.handleSend();
    });

    this.suggestions.forEach(btn => {
      btn.addEventListener('click', () => {
        const q = btn.getAttribute('data-q');
        if (q) this.handleUserMessage(q);
      });
    });

    const clearBtn = document.getElementById('chatbot-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => this.clearHistory());
    }
  }

  toggleWindow() {
    this.window.classList.toggle('open');
    if (this.window.classList.contains('open')) {
      this.input?.focus();
      this.scrollToBottom();
    }
  }

  async handleSend() {
    const text = this.input?.value.trim();
    if (!text || this.isProcessing) return;
    this.input.value = '';
    await this.handleUserMessage(text);
  }

  async handleUserMessage(text) {
    if (this.isProcessing) return;
    this.isProcessing = true;
    this.disableInput(true);

    this.addMessage('user', text);
    this.saveHistory();

    this.showTypingIndicator();
    const delay = 1000 + Math.random() * 1500;
    await new Promise(resolve => setTimeout(resolve, delay));
    this.hideTypingIndicator();

    const response = this.getBotResponse(text);
    this.addMessage('bot', response);
    this.saveHistory();

    this.isProcessing = false;
    this.disableInput(false);
    this.input?.focus();
  }

  getBotResponse(text) {
    const normalized = this.normalize(text);
    if (this.matchAny(normalized, ['pays', 'bénin', 'cameroun', 'sénégal', 'côte d\'ivoire', 'togo', 'burkina'])) return this.responses["est-ce que ça marche"];
    if (this.matchAny(normalized, ['débutant', 'débuter', 'suivre', 'facile', 'simple'])) return this.responses["débutant"];
    if (this.matchAny(normalized, ['temps', 'jour', 'heure', 'combien', 'long', 'durée'])) return this.responses["temps"];
    if (this.matchAny(normalized, ['paiement', 'payer', 'recevoir', 'moyen', 'mobile money', 'momo', 'wave', 'paypal', 'carte'])) return this.responses["paiement"];
    if (this.matchAny(normalized, ['gratuit', 'caché', 'prix', 'coût', 'tarif'])) return this.responses["gratuit"];
    if (this.matchAny(normalized, ['smartphone', 'téléphone', 'android', 'mobile', 'portable'])) return this.responses["smartphone"];

    return this.fallbackResponses[Math.floor(Math.random() * this.fallbackResponses.length)];
  }

  normalize(str) {
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, '')
      .trim();
  }

  matchAny(text, keywords) {
    return keywords.some(kw => text.includes(kw));
  }

  addMessage(sender, text) {
    if (!this.messagesContainer) return;
    const msgDiv = document.createElement('div');
    msgDiv.className = `msg ${sender}-msg`;
    msgDiv.textContent = text;
    this.messagesContainer.appendChild(msgDiv);
    this.scrollToBottom();
  }

  showTypingIndicator() {
    if (!this.messagesContainer) return;
    this.typingIndicator = document.createElement('div');
    this.typingIndicator.className = 'msg bot-msg typing-indicator';
    this.typingIndicator.setAttribute('aria-label', 'L’assistant rédige...');
    this.typingIndicator.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
    this.messagesContainer.appendChild(this.typingIndicator);
    this.scrollToBottom();
  }

  hideTypingIndicator() {
    if (this.typingIndicator) {
      this.typingIndicator.remove();
      this.typingIndicator = null;
    }
  }

  disableInput(disabled) {
    if (this.input) this.input.disabled = disabled;
    if (this.sendBtn) this.sendBtn.disabled = disabled;
  }

  scrollToBottom() {
    if (this.messagesContainer) {
      this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }
  }

  saveHistory() {
    if (!this.messagesContainer) return;
    const messages = [];
    this.messagesContainer.querySelectorAll('.msg:not(.typing-indicator)').forEach(msg => {
      messages.push({
        type: msg.classList.contains('user-msg') ? 'user' : 'bot',
        text: msg.textContent
      });
    });
    localStorage.setItem('chatbotHistory', JSON.stringify(messages));
  }

  loadHistory() {
    const history = JSON.parse(localStorage.getItem('chatbotHistory') || '[]');
    history.forEach(msg => this.addMessage(msg.type, msg.text));
  }

  clearHistory() {
    if (!this.messagesContainer) return;
    this.messagesContainer.innerHTML = '';
    localStorage.removeItem('chatbotHistory');
    this.addMessage('bot', "Salut ! Je suis l'assistant virtuel de Godwill. Pose-moi une question ou choisis un sujet ci-dessous.");
    this.saveHistory();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new Chatbot();
});