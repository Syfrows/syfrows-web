/* Budget question before the calendar. Projects of $5,000 and up go straight
   to the calendar; smaller ones are offered the free audit, with a way to
   book anyway. Arriving with ?q=1 (from a form that already asked) skips it.
   If this script never runs, the gate stays hidden and the calendar shows. */
(function () {
  var gate = document.getElementById('sy-book-gate');
  var embed = document.getElementById('sy-book-embed');
  if (!gate || !embed) return;
  if (/[?&]q=1\b/.test(location.search)) return;
  var low = gate.querySelector('.sy-book-low');
  gate.hidden = false;
  embed.style.display = 'none';
  function track(name, params) {
    try {
      params = params || {};
      if (typeof gtag === 'function') gtag('event', name, Object.assign({ send_to: 'G-J68BRDSGJ0' }, params));
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(Object.assign({ event: name }, params));
    } catch (e) {}
  }
  function openCalendar() {
    gate.hidden = true;
    embed.style.display = '';
    embed.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }
  gate.addEventListener('change', function (e) {
    var el = e.target;
    if (!el || el.name !== 'book_budget') return;
    track('book_budget', { budget: el.value });
    if (el.getAttribute('data-tier') === 'high') { if (low) low.hidden = true; openCalendar(); }
    else if (low) low.hidden = false;
  });
  var anyway = gate.querySelector('.sy-book-anyway');
  if (anyway) anyway.addEventListener('click', function () { track('book_anyway'); openCalendar(); });
})();

/* Syfrows: the booking calendar, embedded so the visitor never leaves the site.
   The iframe is in the markup rather than built by HubSpot's embed script,
   which was being blocked and left the page empty. This file only does two
   things: swap in our own confirmation when HubSpot says a booking went
   through, and show a direct link if the iframe never loads. */
(function () {
  var embed = document.getElementById('sy-book-embed');
  var frame = document.getElementById('sy-book-frame');
  var done = document.getElementById('sy-book-done');
  if (!embed || !frame || !done) return;

  var BOOKING_URL = 'https://meetings-na2.hubspot.com/syfrows-digital-services-agency';
  var loaded = false;
  var finished = false;
  /* The site's scripts run after window load, so the iframe has usually
     finished loading before this listener exists and its load event is
     missed. On its own that made the timer below hide a calendar that was
     working perfectly. Any message from HubSpot proves the embed is alive,
     so that counts as loaded too. */
  var alive = false;

  frame.addEventListener('load', function () { loaded = true; });

  function fallback() {
    if (loaded || alive || finished || embed.hidden) return;
    /* Still behind the budget question: check again once it is showing. */
    if (embed.style.display === 'none') { setTimeout(fallback, 12000); return; }
    /* The calendar is left on screen. Hiding it was costing real bookings
       whenever this timer misjudged a working embed, and an empty frame
       beside this note costs nothing when it really has failed. */
    var box = document.createElement('div');
    box.className = 'sy-book-fallback';
    box.innerHTML = '<p>Calendar slow to appear? That is usually a browser extension or network filter.</p>' +
      '<p><a class="btn" href="' + BOOKING_URL + '" target="_blank" rel="noopener">Open the booking page <span></span></a></p>' +
      '<p class="sy-book-alt">Or email <a href="mailto:info@syfrows.com">info@syfrows.com</a> and we will send you times.</p>';
    embed.appendChild(box);
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'book_embed_failed' });
    } catch (e) {}
  }
  setTimeout(fallback, 12000);

  /* Pull the booker's name and email out of HubSpot's message when it carries
     them, so the follow-up automation can add a deal for the call. HubSpot
     already sends its own confirmation email, so no reply goes out for these. */
  function bookingContact(d) {
    try {
      var r = d && d.meetingsPayload && d.meetingsPayload.bookingResponse;
      var c = (r && r.postResponse && r.postResponse.contact) || (r && r.contact) || {};
      var ev = (r && r.event) || {};
      if (!c.email) return null;
      return { email: c.email, name: [c.firstName, c.lastName].filter(Boolean).join(' '),
               message: ev.dateTime ? 'Call booked for ' + new Date(ev.dateTime).toISOString() : '' };
    } catch (e) { return null; }
  }

  function booked(d) {
    if (finished) return;
    finished = true;
    var who = bookingContact(d);
    if (who && window.syfrowsLeadHook) window.syfrowsLeadHook('booking', who);
    embed.hidden = true;
    done.hidden = false;
    var ret = document.getElementById('sy-book-return');
    if (ret) ret.hidden = true;
    done.scrollIntoView({ block: 'center', behavior: 'smooth' });

    /* Send them back to the site on their own. The countdown is visible and
       has a "go now" link beside it, so nobody is moved without warning. */
    var secs = document.getElementById('sy-book-secs');
    var left = 8;
    var tick = setInterval(function () {
      left -= 1;
      if (secs) secs.textContent = String(left);
      if (left <= 0) {
        clearInterval(tick);
        window.location.href = 'index.html';
      }
    }, 1000);
    /* Any click or key press means they are reading, so stop the clock. */
    ['click', 'keydown', 'touchstart'].forEach(function (ev) {
      done.addEventListener(ev, function () {
        clearInterval(tick);
        var c = done.querySelector('.sy-book-count');
        if (c) c.hidden = true;
      }, { once: true });
    });
    try {
      if (typeof gtag === 'function') {
        gtag('event', 'book_call_completed', { send_to: 'G-J68BRDSGJ0', page_path: location.pathname });
      }
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'book_call_completed' });
    } catch (e) {}
  }

  window.addEventListener('message', function (e) {
    var host;
    try { host = new URL(e.origin).hostname; } catch (err) { return; }
    if (!/(^|\.)hubspot\.com$/.test(host) && !/(^|\.)hsappstatic\.net$/.test(host)) return;
    alive = true;

    var d = e.data;
    if (!d) return;

    // HubSpot asks the parent to resize the frame as the booking flow moves on.
    if (d && typeof d === 'object' && d.meetingBookSucceeded === true) return booked(d);
    if (typeof d === 'object') {
      var h = d.meetingsFrameHeight || d.height ||
              (d.meetingBookSucceeded ? null : (d.payload && d.payload.height));
      if (h && !isNaN(h) && h > 200) frame.style.height = Math.ceil(h) + 'px';
    }

    /* HubSpot has used several shapes for the booked signal over the years and
       does not document which one a given account gets. Observed traffic from
       this widget: "readyForConsentListener", {type:"iframe-title"} and
       {height:n}. Rather than guess the success shape, match on the name in
       any form - it appears nowhere else. */
    try {
      var probe = typeof d === 'string' ? d : JSON.stringify(d);
      if (/meetingBookSucceeded|bookingSucceeded|bookingResponse|MEETING_BOOKED/i.test(probe)) return booked(d);
    } catch (err) {}
    if (typeof d === 'object' && d.meetingsPayload && d.meetingsPayload.bookingResponse) return booked(d);
  });
})();
