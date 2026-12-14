/* Syfrows: copy each real lead to the follow-up automation (Make), which puts
   it in HubSpot as a contact and a deal and handles the reply emails.
   This runs alongside the FormSubmit email, never instead of it: it is called
   only after a form has already been accepted, it sends in the background,
   and any failure here is ignored so a visitor never sees an error from it.
   sendBeacon with form-encoded data needs no CORS preflight and still goes
   out if the page navigates away straight after (as the booking page does). */
(function () {
  var HOOK = "https://hook.eu1.make.com/rjlbho3j3j6dubhdg6idj2fcbeo6i95u";
  var KEEP = ["name", "email", "phone", "company", "company_website", "website",
              "budget", "timeline", "goal", "revenue", "service", "message", "comment"];

  window.syfrowsLeadHook = function (type, data) {
    try {
      data = data || {};
      if (!data.email || data.website_url_confirm) return;
      var p = new URLSearchParams();
      p.append("lead_type", type);
      KEEP.forEach(function (k) {
        if (data[k] != null && String(data[k]).trim() !== "") p.append(k, String(data[k]).slice(0, 2000));
      });
      p.append("page", location.origin + location.pathname);
      p.append("src", "syfrows-web");
      var sent = false;
      if (navigator.sendBeacon) sent = navigator.sendBeacon(HOOK, p);
      if (!sent) fetch(HOOK, { method: "POST", mode: "no-cors", keepalive: true, body: p }).catch(function () {});
    } catch (e) {}
  };
})();
