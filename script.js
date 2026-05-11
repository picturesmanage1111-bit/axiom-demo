// ----- Signup form -----
function handleSignup(e) {
  e.preventDefault();
  const form = e.target;
  const email = form.querySelector('input').value;
  const msg = document.getElementById('signup-msg');
  msg.textContent = `✓ ${email} 宛にアクセスリンクを送信しました。メールをご確認ください。`;
  form.reset();
  setTimeout(() => { msg.textContent = ''; }, 6000);
}

// ----- Animated stat counters -----
const formatNum = (n, decimals) => {
  if (decimals > 0) return n.toFixed(decimals);
  return Math.round(n).toLocaleString();
};

const animateCount = (el) => {
  const targetStr = el.dataset.target;
  const target = parseFloat(targetStr);
  const decimals = (targetStr.split('.')[1] || '').length;
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const duration = 1600;
  const start = performance.now();

  const tick = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    const val = target * eased;
    el.textContent = `${prefix}${formatNum(val, decimals)}${suffix}`;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('.stat-num').forEach((el) => statObserver.observe(el));

// ----- Reveal on scroll -----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.ds-card, .price-card, .feature-list li, .stat').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity .55s ease ${(i % 6) * 50}ms, transform .55s ease ${(i % 6) * 50}ms`;
  revealObserver.observe(el);
});

// ----- Dataset card spotlight -----
document.querySelectorAll('.ds-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mx', x + '%');
    card.style.setProperty('--my', y + '%');
  });
});

// ----- Live price ticker on viz card -----
const priceEl = document.querySelector('.viz-val');
if (priceEl) {
  let price = 487.23;
  setInterval(() => {
    const drift = (Math.random() - 0.45) * 0.6;
    price = Math.max(480, Math.min(495, price + drift));
    const whole = Math.floor(price);
    const decimal = String(Math.floor((price - whole) * 100)).padStart(2, '0');
    priceEl.innerHTML = `$ ${whole}.<small>${decimal}</small>`;
  }, 1400);
}

// ----- Code tab toggle (visual only) -----
document.querySelectorAll('.code-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.code-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ----- Subtle parallax on hero visual -----
const visual = document.querySelector('.hero-visual');
if (visual) {
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 8;
    const y = (e.clientY / window.innerHeight - 0.5) * 8;
    visual.style.transform = `translate(${x}px, ${y}px)`;
  });
}
