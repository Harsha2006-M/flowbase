document.addEventListener('DOMContentLoaded', () => {
  const startFreeButtons = document.querySelectorAll('.start-free-btn');
  const modal = document.getElementById('start-free-modal');
  const modalClose = document.getElementById('modal-close-btn');
  const form = document.getElementById('start-free-form');
  const successMessage = document.getElementById('modal-success');
  const workspaceStatus = document.getElementById('workspace-status');
  const runWorkflowBtn = document.getElementById('mockup-run-btn');
  const mockupCanvasArea = document.getElementById('mockup-canvas-area');
  const demoPlayBtn = document.getElementById('demo-play-btn');
  const demoStatus = document.getElementById('demo-status');
  const demoCaption = document.getElementById('demo-caption');
  const demoScreen = document.getElementById('demo-screen');

  const openModal = () => {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  };

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    successMessage.hidden = true;
    form.reset();
  };

  startFreeButtons.forEach((button) => {
    button.addEventListener('click', openModal);
  });

  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('workspace-name').value.trim();
    if (!name) return;

    successMessage.hidden = false;
    form.style.display = 'none';
    workspaceStatus.innerHTML = `<span class="status-pill">Workspace Live</span><span class="status-text">${name} is ready — you can start building your first automation.</span>`;
    setTimeout(() => {
      closeModal();
      mockupCanvasArea?.classList.add('workspace-active');
      runWorkflowBtn?.classList.add('btn-success');
      runWorkflowBtn?.focus();
    }, 1200);
  });

  runWorkflowBtn?.addEventListener('click', () => {
    if (!mockupCanvasArea?.classList.contains('workspace-active')) {
      openModal();
      return;
    }

    runWorkflowBtn.textContent = '✓ Workflow Running';
    runWorkflowBtn.classList.add('is-running');
    if (demoPlayBtn) {
      demoPlayBtn.classList.add('demo-running');
      demoStatus.textContent = '● Running';
      demoCaption.innerHTML = '<strong>Workflow in progress</strong><span>Analyzing prompt → generating scene assets → publishing clip</span>';
    }
    setTimeout(() => {
      runWorkflowBtn.textContent = '▶ Run Workflow';
      runWorkflowBtn.classList.remove('is-running');
      if (demoPlayBtn) {
        demoPlayBtn.classList.remove('demo-running');
        demoStatus.textContent = '● Completed';
        demoCaption.innerHTML = '<strong>Video published successfully</strong><span>Completed in 12s · 4 variants generated</span>';
      }
    }, 1800);
  });

  demoPlayBtn?.addEventListener('click', () => {
    demoPlayBtn.classList.add('demo-running');
    demoStatus.textContent = '● Running';
    demoCaption.innerHTML = '<strong>Application is running</strong><span>Live preview of AI video generation in progress</span>';
    demoScreen.classList.add('demo-screen-active');

    setTimeout(() => {
      demoPlayBtn.classList.remove('demo-running');
      demoStatus.textContent = '● Completed';
      demoCaption.innerHTML = '<strong>Video delivered</strong><span>8 scenes rendered · ready for review</span>';
      demoScreen.classList.remove('demo-screen-active');
    }, 2200);
  });

  const faqRows = document.querySelectorAll('.faq-row');
  faqRows.forEach((row) => {
    const button = row.querySelector('.faq-question-btn');
    button?.addEventListener('click', () => {
      faqRows.forEach((item) => {
        if (item !== row) {
          item.classList.remove('active');
        }
      });
      row.classList.toggle('active');
    });
  });

  const billingButtons = document.querySelectorAll('.toggle-option');
  const currencyButtons = document.querySelectorAll('.currency-btn');
  const priceElements = document.querySelectorAll('.plan-price');

  const formatPrice = (value, currency) => {
    const symbols = { usd: '$', eur: '€', inr: '₹' };
    const decimals = { usd: 0, eur: 0, inr: 0 };
    return `${symbols[currency]}${Number(value).toLocaleString('en-US', { maximumFractionDigits: decimals[currency] })}`;
  };

  const updatePricing = (currency, billing) => {
    priceElements.forEach((price) => {
      const baseValue = Number(price.dataset[`price${currency.charAt(0).toUpperCase()}${currency.slice(1)}`]);
      const adjustedValue = billing === 'annual' ? Math.round(baseValue * 0.8) : baseValue;
      const suffix = billing === 'annual' ? '/mo billed annually' : '/month';
      price.textContent = formatPrice(adjustedValue, currency);
      price.parentElement.querySelector('.plan-price-period').textContent = suffix;
    });
  };

  let currentCurrency = 'usd';
  let currentBilling = 'monthly';

  billingButtons.forEach((button) => {
    button.addEventListener('click', () => {
      billingButtons.forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
      currentBilling = button.dataset.billing;
      updatePricing(currentCurrency, currentBilling);
    });
  });

  currencyButtons.forEach((button) => {
    button.addEventListener('click', () => {
      currencyButtons.forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
      currentCurrency = button.dataset.currency;
      updatePricing(currentCurrency, currentBilling);
    });
  });

  updatePricing(currentCurrency, currentBilling);
});
