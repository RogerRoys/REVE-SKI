(function () {
  function setup(note) {
    if (note.dataset.bound) return;
    var form = note.closest('form'), panel = note.closest('[data-rv-product]');
    if (!form || !panel) return;
    var id = form.querySelector('input[name="id"]');
    var button = form.querySelector('[data-rv-atc]');
    var qty = form.querySelector('input[name="quantity"]');
    var property = form.querySelector('[data-phoenix-property]');
    var sticky = document.querySelector('[data-rv-sticky="' + panel.dataset.rvProduct + '"] [data-rv-atc]');
    var normal = "Add to cart";
    var ready = note.querySelector('[data-m-ready]');
    function isReadyM() { return ready && id.value === '52188626518311'; }
    function mixed() { return isReadyM() && Number(qty.value) > Number(ready.dataset.mReady); }
    function getLimit() {
      if (mixed()) return Number(ready.dataset.mReady) + 5;
      var row = note.querySelector('[data-release-id="' + id.value + '"]');
      return row ? Number(row.dataset.left) : null;
    }
    function setTerms(preorder) {
      if (ready) ready.hidden = !isReadyM();
      property.disabled = !preorder;
      property.value = mixed() ? 'Additional M pairs expected to ship the week of January 4, 2027' : 'Expected to ship the week of January 4, 2027';
    }
    note.dataset.bound = '1';
    function sync() {
      var limit = getLimit(), isPreorder = limit !== null;
      setTerms(isPreorder && limit);
      qty.max = isPreorder && limit ? String(limit) : '99';
      if (+qty.value > +qty.max) qty.value = qty.max;
      button.dataset.add = isPreorder && limit ? 'Pre-order' : normal;
      if (isPreorder) {
        button.disabled = !limit;
        button.textContent = limit ? 'Pre-order' : button.dataset.soldout;
      } else if (button.textContent.trim() === 'Pre-order') {
        button.textContent = button.disabled ? button.dataset.soldout : normal;
      }
      if (sticky) {
        sticky.disabled = button.disabled;
        sticky.textContent = button.textContent;
      }
    }
    form.addEventListener('variant:change', function () { queueMicrotask(sync); });
    id.addEventListener('change', function () { queueMicrotask(sync); });
    qty.addEventListener("input", function () { if (isReadyM()) sync(); })
    form.addEventListener('click', function (e) {
      if (e.target.closest('[data-rv-qty]')) queueMicrotask(function () {
        if (isReadyM()) sync()
        if (+qty.value > +qty.max) qty.value = qty.max;
      });
    });
    form.addEventListener('submit', function (e) {
      var limit = getLimit(), isPreorder = limit !== null;
      setTerms(isPreorder && limit);
      if (isPreorder && (!limit || !qty.checkValidity() || !qty.value || +qty.value > limit)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        qty.reportValidity();
      }
    }, true);
    sync();
  }
  function init() { document.querySelectorAll('[data-phoenix-limit]').forEach(setup); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  document.addEventListener('shopify:section:load', init);
})();
