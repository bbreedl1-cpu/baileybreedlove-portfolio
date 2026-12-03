(() => {
  const OWNED_KEY = 'stagepass-owned-tickets';
  const RESALE_KEY = 'stagepass-resale-listings';

  const empty = document.querySelector('#ticket-empty');
  const overview = document.querySelector('#ticket-overview');
  const detail = document.querySelector('#ticket-detail');
  const list = document.querySelector('#ticket-event-list');
  const detailHeader = document.querySelector('#ticket-detail-header');
  const carousel = document.querySelector('#ticket-carousel');
  const position = document.querySelector('#ticket-position');
  const countLabel = document.querySelector('#ticket-count-label');
  const prev = document.querySelector('#ticket-prev');
  const next = document.querySelector('#ticket-next');
  const back = document.querySelector('#ticket-back-button');
  const actionsPanel = document.querySelector('#ticket-actions-panel');

  let currentGroupKey = null;
  let currentIndex = 0;

  function readArray(key) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeArray(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function esc(value) {
    return String(value ?? '').replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
  }

  function eventInfo(ticket) {
    const info = typeof eventCatalog !== 'undefined' ? eventCatalog[ticket.eventId] : null;
    return {
      name: info?.name || ticket.eventId || 'Event',
      tour: info?.tour || 'Live Event',
      image: info?.image || '',
      fallback: info?.fallback || '',
      venue: ticket.venue || info?.venue || 'Venue',
      date: ticket.dateFull || info?.dateFull || 'Event date',
      time: ticket.time || info?.time || '',
      cityLine: ticket.venue || info?.venue || ''
    };
  }

  function groupKey(ticket) {
    return [ticket.eventId, ticket.venueIndex ?? 0, ticket.dateFull || '', ticket.venue || ''].join('|');
  }

  function normalizeLegacyTickets() {
    const tickets = readArray(OWNED_KEY);
    let changed = false;
    const normalized = [];

    tickets.forEach((ticket, ticketIndex) => {
      const count = Math.max(1, Number(ticket.count) || 1);
      const seatText = String(ticket.seat ?? '').trim();
      const numeric = /^\d+$/.test(seatText) ? Number(seatText) : null;
      const trailing = seatText.match(/^(.*?)(\d+)$/);
      const seed = [...`${ticket.eventId}-${ticket.section}-${ticket.row}-${seatText}-${ticketIndex}`]
        .reduce((sum, char) => sum + char.charCodeAt(0), 0);
      const fallbackStart = (seed % 16) + 4;

      if (count === 1 && (numeric !== null || trailing)) {
        normalized.push({ ...ticket, count: 1 });
        return;
      }

      if (count > 1 || (!numeric && !trailing)) changed = true;
      for (let i = 0; i < count; i += 1) {
        let seat;
        if (numeric !== null) seat = String(numeric + i);
        else if (trailing) seat = `${trailing[1]}${Number(trailing[2]) + i}`;
        else seat = String(fallbackStart + i);

        normalized.push({
          ...ticket,
          id: count > 1 ? `${ticket.id || 'legacy'}-seat-${i + 1}` : ticket.id,
          seat,
          count: 1
        });
      }
    });

    if (changed) writeArray(OWNED_KEY, normalized);
    return normalized;
  }

  function visibleTickets() {
    const tickets = normalizeLegacyTickets();
    const kept = tickets.filter(t => t.status !== 'refunded');
    if (kept.length !== tickets.length) writeArray(OWNED_KEY, kept);
    return kept.filter(t => t.status !== 'resale_sold');
  }

  function groups() {
    const map = new Map();
    visibleTickets().forEach(ticket => {
      const key = groupKey(ticket);
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(ticket);
    });
    return map;
  }

  function statusLabel(ticket) {
    if (ticket.status === 'listed_for_resale') return 'Listed for resale';
    return 'Ready to scan';
  }

  function ticketCode(ticket) {
    const eventChunk = String(ticket.eventId || 'EVENT').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
    const idChunk = String(ticket.id || '').replace(/[^a-zA-Z0-9]/g, '').slice(-6).toUpperCase();
    return `STAGEPASS · ${eventChunk}-${ticket.section}-${ticket.row}-${ticket.seat}-${idChunk}`;
  }

  function showOverview() {
    currentGroupKey = null;
    currentIndex = 0;
    history.replaceState(null, '', 'ticket.html');
    renderOverview();
  }

  function renderOverview() {
    const grouped = groups();
    detail.hidden = true;
    if (!grouped.size) {
      empty.hidden = false;
      overview.hidden = true;
      return;
    }

    empty.hidden = true;
    overview.hidden = false;
    list.innerHTML = '';

    grouped.forEach((tickets, key) => {
      const ticket = tickets[0];
      const info = eventInfo(ticket);
      const active = tickets.filter(t => t.status === 'active').length;
      const listed = tickets.filter(t => t.status === 'listed_for_resale').length;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'ticket-event-overview-card';
      button.innerHTML = `
        <span class="ticket-event-overview-image">${info.image ? `<img src="${esc(info.image)}" alt="" data-fallback="${esc(info.fallback)}">` : ''}</span>
        <span class="ticket-event-overview-copy">
          <span class="ticket-overview-kicker">${esc(info.date)}${info.time ? ` · ${esc(info.time)}` : ''}</span>
          <strong>${esc(info.name)}</strong>
          <span>${esc(info.venue)}</span>
          <span class="ticket-overview-meta">${tickets.length} Ticket${tickets.length === 1 ? '' : 's'}${listed ? ` · ${listed} listed for resale` : active ? ' · Ready to scan' : ''}</span>
        </span>
        <span class="ticket-event-overview-arrow" aria-hidden="true">›</span>`;
      button.addEventListener('click', () => openGroup(key));
      list.append(button);
    });
  }

  function openGroup(key) {
    const grouped = groups();
    if (!grouped.has(key)) return showOverview();
    currentGroupKey = key;
    currentIndex = 0;
    history.replaceState(null, '', `ticket.html?group=${encodeURIComponent(key)}`);
    renderDetail();
  }

  function renderDetail() {
    const grouped = groups();
    const tickets = grouped.get(currentGroupKey);
    if (!tickets?.length) return showOverview();
    currentIndex = Math.min(currentIndex, tickets.length - 1);
    const selected = tickets[currentIndex];
    const info = eventInfo(selected);

    empty.hidden = true;
    overview.hidden = true;
    detail.hidden = false;

    detailHeader.innerHTML = `
      <section class="ticket-detail-event-header">
        <div class="ticket-detail-event-image">${info.image ? `<img src="${esc(info.image)}" alt="${esc(info.name)} concert artwork" data-fallback="${esc(info.fallback)}">` : ''}</div>
        <div>
          <span class="purchased-badge">Purchased</span>
          <h1>${esc(info.name)}</h1>
          <p>${esc(info.tour)}</p>
          <p>${esc(info.date)}${info.time ? ` · ${esc(info.time)}` : ''}</p>
          <p>${esc(info.venue)}</p>
        </div>
      </section>`;

    countLabel.textContent = `${tickets.length} Ticket${tickets.length === 1 ? '' : 's'}`;
    position.textContent = `Ticket ${currentIndex + 1} of ${tickets.length}`;
    prev.disabled = currentIndex === 0;
    next.disabled = currentIndex === tickets.length - 1;

    const ticket = selected;
    const listed = ticket.status === 'listed_for_resale';
    const transferred = ticket.status === 'transferred';
    const transferPending = ticket.status === 'transfer_pending';
    const extras = Array.isArray(ticket.extras) && ticket.extras.length
      ? `<div class="ticket-mini-extras"><span>Add-ons</span><strong>${ticket.extras.map(esc).join(' · ')}</strong></div>` : '';

    carousel.innerHTML = `
      <article class="mobile-ticket-card ticket-detail-card ${listed ? 'ticket-listed' : ''} ${transferred ? 'ticket-transferred' : ''}" data-ticket-index="${currentIndex}" aria-label="Ticket ${currentIndex + 1} of ${tickets.length}" aria-current="true">
        <div class="ticket-card-top">
          <div><p class="ticket-small-label">StagePass Mobile Ticket</p><h3>${esc(info.name)}</h3><p>${esc(info.tour)}</p></div>
          <div class="ticket-date-block"><strong>${esc((ticket.dateShortUpper || ticket.dateShort || info.date).toUpperCase())}</strong><span>${esc(ticket.time || info.time)}</span></div>
        </div>
        <div class="ticket-details-grid">
          <div><span>SECTION</span><strong>${esc(ticket.section)}</strong></div>
          <div><span>ROW</span><strong>${esc(ticket.row)}</strong></div>
          <div><span>SEAT</span><strong>${esc(ticket.seat)}</strong></div>
        </div>
        <div class="ticket-venue-row"><span>Venue</span><strong>${esc(ticket.venue || info.venue)}</strong></div>
        ${extras}
        ${transferPending ? `<div class="ticket-status-strip pending">Transfer pending · ${esc(ticket.transferRecipient || 'Waiting for recipient')}</div>` : ''}
        ${transferred ? `<div class="ticket-status-strip confirmed">Transfer confirmed · ${esc(ticket.transferRecipient || 'Recipient accepted')}</div>` : ''}
        <div class="ticket-barcode-area ${listed || transferred ? 'is-disabled' : ''}">
          <div class="barcode" role="img" aria-label="Demo ticket barcode"></div>
          <p class="ticket-code">${esc(ticketCode(ticket))}</p>
          ${listed ? '<p class="barcode-disabled-message">Barcode temporarily disabled while this ticket is listed for resale.</p>' : ''}
          ${transferred ? '<p class="barcode-disabled-message">Barcode disabled — this ticket was transferred.</p>' : ''}
        </div>
      </article>`;

    renderActions(selected);
  }

  function selectTicket(index) {
    const tickets = groups().get(currentGroupKey) || [];
    if (!tickets.length) return;
    currentIndex = Math.max(0, Math.min(index, tickets.length - 1));
    renderDetail();
  }

  function actionIcon(type) {
    const icons = {
      transfer: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-7 7M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/></svg>',
      resell: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 13V7a2 2 0 0 0-2-2h-6L4 13l7 7 8-8Z"/><circle cx="16" cy="9" r="1"/></svg>',
      refund: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7 4 12l5 5M4 12h10a6 6 0 0 1 6 6"/></svg>'
    };
    return icons[type];
  }

  function renderActions(ticket) {
    actionsPanel.classList.remove('overlay-mode');
    delete actionsPanel.dataset.activeAction;
    const listed = ticket.status === 'listed_for_resale';
    const transferred = ticket.status === 'transferred';
    const pending = ticket.status === 'transfer_pending';
    actionsPanel.innerHTML = `
      <div class="ticket-action-heading">
        <p class="ticket-small-label">Ticket options</p>
        <h3>Manage Ticket ${currentIndex + 1}</h3>
      </div>
      <div class="ticket-action-icons" role="group" aria-label="Ticket options">
        <button class="ticket-action-icon" type="button" data-action="transfer" aria-label="Transfer ticket" ${listed ? 'disabled' : ''}>${actionIcon('transfer')}<span>Transfer</span></button>
        <button class="ticket-action-icon" type="button" data-action="resell" aria-label="Resell ticket" ${transferred || pending ? 'disabled' : ''}>${actionIcon('resell')}<span>Resell</span></button>
        <button class="ticket-action-icon danger" type="button" data-action="refund" aria-label="Request refund" ${transferred || pending || listed ? 'disabled' : ''}>${actionIcon('refund')}<span>Refund</span></button>
      </div>
      <div class="ticket-action-overlay" id="ticket-action-overlay" hidden>
        <button class="ticket-overlay-close" id="ticket-overlay-close" type="button" aria-label="Close ticket option">×</button>
        <div id="ticket-action-overlay-content"></div>
      </div>`;

    actionsPanel.querySelectorAll('[data-action]').forEach(button => {
      button.addEventListener('click', () => openActionOverlay(button.dataset.action, ticket));
    });
    if (listed) openActionOverlay('resell', ticket, false);
    else if (pending || transferred) openActionOverlay('transfer', ticket, false);
  }

  function openActionOverlay(action, ticket, focus = true) {
    const overlay = document.querySelector('#ticket-action-overlay');
    const content = document.querySelector('#ticket-action-overlay-content');
    if (!overlay || !content) return;

    overlay.hidden = false;
    actionsPanel.classList.add('overlay-mode');
    actionsPanel.dataset.activeAction = action;
    actionsPanel.querySelectorAll('.ticket-action-icon').forEach(btn => btn.classList.toggle('is-active', btn.dataset.action === action));

    if (action === 'transfer') renderTransferOverlay(ticket, content);
    if (action === 'resell') renderResellOverlay(ticket, content);
    if (action === 'refund') renderRefundOverlay(ticket, content);

    const close = document.querySelector('#ticket-overlay-close');
    close.onclick = closeActionOverlay;
    if (focus) requestAnimationFrame(() => close.focus());
  }

  function closeActionOverlay() {
    const overlay = document.querySelector('#ticket-action-overlay');
    if (overlay) overlay.hidden = true;
    actionsPanel.classList.remove('overlay-mode');
    delete actionsPanel.dataset.activeAction;
    actionsPanel.querySelectorAll('.ticket-action-icon').forEach(btn => btn.classList.remove('is-active'));
  }

  function renderRefundOverlay(ticket, content) {
    content.innerHTML = `
      <p class="ticket-small-label">Refund</p>
      <h3>Request Refund</h3>
      <p>Refund Section ${esc(ticket.section)}, Row ${esc(ticket.row)}, Seat ${esc(ticket.seat)}?</p>
      <button class="primary-button danger-primary overlay-primary" id="detail-confirm-refund" type="button">Confirm Refund</button>
      <div class="ticket-management-result" id="detail-action-result" hidden aria-live="polite"></div>`;
    document.querySelector('#detail-confirm-refund').addEventListener('click', () => {
      const all = readArray(OWNED_KEY);
      const index = all.findIndex(t => t.id === ticket.id);
      if (index >= 0) {
        all[index] = {...all[index], status:'refunded', refundedAt:new Date().toISOString()};
        writeArray(OWNED_KEY, all);
      }
      showResult('Refund confirmed. This ticket will be removed after you leave this page.', 'success');
    });
  }

  function renderResellOverlay(ticket, content) {
    if (ticket.status === 'listed_for_resale') {
      content.innerHTML = `
        <p class="ticket-small-label">Resell</p>
        <h3>Ticket Listed</h3>
        <p>This ticket is currently listed for resale. Its barcode stays disabled until the listing is canceled.</p>
        <button class="primary-button overlay-primary" id="detail-cancel-resale" type="button">Cancel Resale Listing</button>
        <div class="ticket-management-result" id="detail-action-result" hidden aria-live="polite"></div>`;
      document.querySelector('#detail-cancel-resale').addEventListener('click', () => cancelResale(ticket));
      return;
    }

    content.innerHTML = `
      <p class="ticket-small-label">Resell</p>
      <h3>List Ticket for Resale</h3>
      <form class="resell-form overlay-form" id="detail-resell-form" novalidate>
        <label class="validated-field">
          <span>Asking price</span>
          <div class="currency-input"><span>$</span><input id="detail-resell-price" type="number" min="1" max="1000" required></div>
          <small class="field-feedback" id="detail-price-feedback">Enter $1–$1,000.</small>
        </label>
        <label class="validated-field">
          <span>Email</span>
          <input id="detail-resell-email" type="email" placeholder="name@example.com" required>
          <small class="field-feedback" id="detail-email-feedback">Enter a valid email.</small>
        </label>
        <div class="verification-row">
          <button class="secondary-button compact-button" id="detail-send-code" type="button">Send Verification Code</button>
          <p id="detail-demo-code" class="verification-demo-code" hidden></p>
        </div>
        <label class="validated-field">
          <span>6-digit verification code</span>
          <input id="detail-resell-code" inputmode="numeric" maxlength="6" disabled required>
          <small class="field-feedback" id="detail-code-feedback">Send a code first.</small>
        </label>
        <button class="primary-button overlay-primary" id="detail-list-ticket" type="submit" disabled>List Ticket</button>
      </form>
      <div class="ticket-management-result" id="detail-action-result" hidden aria-live="polite"></div>`;

    const price = document.querySelector('#detail-resell-price');
    const email = document.querySelector('#detail-resell-email');
    const code = document.querySelector('#detail-resell-code');
    const demo = document.querySelector('#detail-demo-code');
    const listButton = document.querySelector('#detail-list-ticket');
    const codeFeedback = document.querySelector('#detail-code-feedback');
    let verification = null;
    let verified = false;

    function updateVerifiedState() {
      verified = Boolean(verification && code.value === verification);
      listButton.disabled = !verified;
      if (!verification) {
        codeFeedback.textContent = 'Send a code first.';
      } else if (verified) {
        codeFeedback.textContent = 'Code verified. You can list this ticket.';
      } else {
        codeFeedback.textContent = 'Enter the 6-digit code that was sent.';
      }
    }

    document.querySelector('#detail-send-code').addEventListener('click', () => {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        document.querySelector('#detail-email-feedback').textContent = 'Enter a complete email address first.';
        email.focus();
        return;
      }
      verification = String(Math.floor(100000 + Math.random() * 900000));
      verified = false;
      code.disabled = false;
      code.value = '';
      demo.hidden = false;
      demo.textContent = `Prototype verification code: ${verification}`;
      updateVerifiedState();
      code.focus();
    });

    code.addEventListener('input', updateVerifiedState);

    document.querySelector('#detail-resell-form').addEventListener('submit', event => {
      event.preventDefault();
      const priceValue = Number(price.value);
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      updateVerifiedState();
      if (!(priceValue >= 1 && priceValue <= 1000)) return price.focus();
      if (!emailValid) return email.focus();
      if (!verified) return code.focus();

      const listings = readArray(RESALE_KEY);
      const listingId = `resale-${Date.now()}-${Math.random().toString(36).slice(2,6)}`;
      listings.push({id:listingId,ticketId:ticket.id,eventId:ticket.eventId,venueIndex:ticket.venueIndex,section:ticket.section,row:ticket.row,seat:ticket.seat,count:1,askingPrice:priceValue,sellerEmail:email.value.trim(),status:'active',createdAt:new Date().toISOString()});
      writeArray(RESALE_KEY, listings);
      const all = readArray(OWNED_KEY);
      const index = all.findIndex(t => t.id === ticket.id);
      if (index >= 0) {
        all[index] = {...all[index],status:'listed_for_resale',resaleListingId:listingId,updatedAt:new Date().toISOString()};
        writeArray(OWNED_KEY, all);
      }
      renderDetail();
    });
  }

  function renderTransferOverlay(ticket, content) {
    if (ticket.status === 'transferred') {
      content.innerHTML = `
        <p class="ticket-small-label">Transfer</p>
        <h3>Transfer Confirmed</h3>
        <p><strong>${esc(ticket.transferRecipient || 'Recipient')}</strong> accepted this ticket.</p>
        <p class="ticket-status-note confirmed">This barcode is no longer active on your account.</p>`;
      return;
    }
    if (ticket.status === 'transfer_pending') {
      content.innerHTML = `
        <p class="ticket-small-label">Transfer</p>
        <h3>Waiting for Recipient</h3>
        <p><strong>${esc(ticket.transferRecipient || 'Recipient')}</strong> is confirming this ticket.</p>
        <p class="ticket-status-note pending">Transfer pending</p>
        <button class="primary-button overlay-primary" id="detail-confirm-transfer" type="button">Demo: Mark as Confirmed</button>
        <button class="text-button" id="detail-cancel-transfer" type="button">Cancel Transfer</button>`;
      document.querySelector('#detail-confirm-transfer').addEventListener('click', () => updateTransferStatus(ticket, 'transferred'));
      document.querySelector('#detail-cancel-transfer').addEventListener('click', () => updateTransferStatus(ticket, 'active', true));
      return;
    }

    content.innerHTML = `
      <p class="ticket-small-label">Transfer</p>
      <h3>Transfer Ticket</h3>
      <p>Send Section ${esc(ticket.section)}, Row ${esc(ticket.row)}, Seat ${esc(ticket.seat)} to another person.</p>
      <form class="overlay-form" id="detail-transfer-form" novalidate>
        <div class="transfer-methods" role="group" aria-label="Transfer method">
          <label><input type="radio" name="transfer-method" value="email" checked> Email</label>
          <label><input type="radio" name="transfer-method" value="phone"> Phone</label>
        </div>
        <label class="validated-field"><span id="transfer-recipient-label">Email address</span><input id="detail-transfer-recipient" type="text" placeholder="name@example.com" required></label>
        <button class="primary-button overlay-primary" type="submit">Send Ticket</button>
      </form>
      <div class="ticket-management-result" id="detail-action-result" hidden aria-live="polite"></div>`;

    const input = document.querySelector('#detail-transfer-recipient');
    const label = document.querySelector('#transfer-recipient-label');
    document.querySelectorAll('input[name="transfer-method"]').forEach(radio => radio.addEventListener('change', () => {
      const method = document.querySelector('input[name="transfer-method"]:checked').value;
      label.textContent = method === 'email' ? 'Email address' : 'Phone number';
      input.placeholder = method === 'email' ? 'name@example.com' : '(704) 555-1234';
      input.value = '';
    }));
    document.querySelector('#detail-transfer-form').addEventListener('submit', event => {
      event.preventDefault();
      const method = document.querySelector('input[name="transfer-method"]:checked').value;
      const recipient = input.value.trim();
      const valid = method === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient) : /[0-9]{7,}/.test(recipient.replace(/\D/g,''));
      if (!valid) return input.focus();
      const all = readArray(OWNED_KEY);
      const index = all.findIndex(t => t.id === ticket.id);
      if (index >= 0) {
        all[index] = {...all[index],status:'transfer_pending',transferMethod:method,transferRecipient:recipient,transferSentAt:new Date().toISOString(),updatedAt:new Date().toISOString()};
        writeArray(OWNED_KEY, all);
      }
      renderDetail();
    });
  }

  function updateTransferStatus(ticket, status, clear = false) {
    const all = readArray(OWNED_KEY);
    const index = all.findIndex(t => t.id === ticket.id);
    if (index >= 0) {
      all[index] = clear
        ? {...all[index],status:'active',transferMethod:null,transferRecipient:null,transferSentAt:null,transferConfirmedAt:null,updatedAt:new Date().toISOString()}
        : {...all[index],status,transferConfirmedAt:new Date().toISOString(),updatedAt:new Date().toISOString()};
      writeArray(OWNED_KEY, all);
    }
    renderDetail();
  }

  function showResult(message, tone='success') {
    const result = document.querySelector('#detail-action-result');
    if (!result) return;
    result.hidden = false;
    result.dataset.tone = tone;
    result.textContent = message;
  }

  function cancelResale(ticket) {
    const listings = readArray(RESALE_KEY).map(listing => listing.id === ticket.resaleListingId && listing.status === 'active' ? {...listing,status:'cancelled',cancelledAt:new Date().toISOString()} : listing);
    writeArray(RESALE_KEY, listings);
    const all = readArray(OWNED_KEY);
    const index = all.findIndex(t => t.id === ticket.id);
    if (index >= 0) {
      all[index] = {...all[index],status:'active',resaleListingId:null,updatedAt:new Date().toISOString()};
      writeArray(OWNED_KEY, all);
    }
    renderDetail();
  }

  prev.addEventListener('click', () => selectTicket(currentIndex - 1));
  next.addEventListener('click', () => selectTicket(currentIndex + 1));
  back.addEventListener('click', showOverview);

  let swipeStartX = null;
  carousel.addEventListener('pointerdown', event => { swipeStartX = event.clientX; });
  carousel.addEventListener('pointerup', event => {
    if (swipeStartX === null) return;
    const delta = event.clientX - swipeStartX;
    swipeStartX = null;
    if (Math.abs(delta) < 45) return;
    if (delta < 0) selectTicket(currentIndex + 1);
    else selectTicket(currentIndex - 1);
  });

  const requested = new URLSearchParams(location.search).get('group');
  if (requested && groups().has(requested)) openGroup(requested);
  else renderOverview();
})();
