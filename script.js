    (function() {
      // ---------- PRODUCTS with REAL IMAGES (unsplash) ----------
      const products = [
        { id: 1, name: 'Air Max Pulse', category: 'nike', price: 149.99, discount: 20, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=200&fit=crop&crop=center' },
        { id: 2, name: 'Adidas Ultraboost', category: 'adidas', price: 179.99, discount: 15, img: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=300&h=200&fit=crop&crop=center' },
        { id: 3, name: 'Rubber Classic', category: 'rubber', price: 89.99, discount: 0, img: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=300&h=200&fit=crop&crop=center' },
        { id: 4, name: 'Sneaker Pro', category: 'sneaker', price: 129.99, discount: 10, img: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=300&h=200&fit=crop&crop=center' },
        { id: 5, name: 'Nike Air Force 1', category: 'nike', price: 119.99, discount: 5, img: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=300&h=200&fit=crop&crop=center' },
        { id: 6, name: 'Adidas Campus', category: 'adidas', price: 99.99, discount: 25, img: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=300&h=200&fit=crop&crop=center' },
        { id: 7, name: 'Rubber Grip', category: 'rubber', price: 74.99, discount: 0, img: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=300&h=200&fit=crop&crop=center' },
        { id: 8, name: 'Sneaker Elite', category: 'sneaker', price: 159.99, discount: 12, img: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=300&h=200&fit=crop&crop=center' }
      ];

      const testimonials = [
        { text: '“Absolutely love my new Air Max! The comfort is unreal and delivery was super fast.”', author: '— Jake M.' },
        { text: '“Adidas Ultraboost changed my runs. Lightweight and responsive. 10/10.”', author: '— Sarah K.' },
        { text: '“Rubber soles are durable and stylish. Perfect for everyday wear.”', author: '— Alex R.' },
        { text: '“Sneaker Pro is my new favorite. Great price and premium quality.”', author: '— Chris T.' }
      ];

      // DOM refs
      const grid = document.getElementById('productGrid');
      const categoryBtns = document.querySelectorAll('.category-btn');
      const testimonialText = document.getElementById('testimonialText');
      const testimonialAuthor = document.getElementById('testimonialAuthor');
      const prevBtn = document.getElementById('prevTestimonial');
      const nextBtn = document.getElementById('nextTestimonial');
      const faqItems = document.querySelectorAll('.faq-item');
      const themeToggle = document.getElementById('themeToggle');
      const themeLabel = document.getElementById('themeLabel');
      const orderForm = document.getElementById('orderForm');
      const orderFeedback = document.getElementById('orderFeedback');
      const cartBadge = document.getElementById('cartBadge');
      const cartCountDisplay = document.getElementById('cartCountDisplay');
      const cartIcon = document.getElementById('cartIcon');
      const clearCartBtn = document.getElementById('clearCartBtn');

      // ---------- CART STATE ----------
      let cart = [];

      function updateCartUI() {
        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        cartBadge.textContent = totalItems;
        cartCountDisplay.textContent = totalItems;
        // highlight cart if items exist
        if (totalItems > 0) {
          cartBadge.style.background = 'var(--palette-2)';
        } else {
          cartBadge.style.background = 'var(--palette-1)';
        }
        // update shoe select with cart items
        updateShoeSelect();
      }

      function updateShoeSelect() {
        const select = document.getElementById('shoeSelect');
        // keep current selection if possible
        const currentVal = select.value;
        select.innerHTML = '';
        if (cart.length === 0) {
          const opt = document.createElement('option');
          opt.value = 'none';
          opt.textContent = '— cart is empty —';
          select.appendChild(opt);
        } else {
          cart.forEach(item => {
            const opt = document.createElement('option');
            opt.value = item.name;
            opt.textContent = `${item.name} (${item.qty})`;
            select.appendChild(opt);
          });
        }
        // try to restore selection
        if ([...select.options].some(o => o.value === currentVal)) {
          select.value = currentVal;
        }
      }

      function addToCart(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        const existing = cart.find(item => item.id === productId);
        if (existing) {
          existing.qty += 1;
        } else {
          cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
        }
        updateCartUI();
        // subtle feedback
        const btn = document.querySelector(`.btn-add[data-id="${productId}"]`);
        if (btn) {
          const originalText = btn.innerHTML;
          btn.innerHTML = '<i class="fas fa-check"></i> added';
          setTimeout(() => { btn.innerHTML = originalText; }, 1200);
        }
      }

      function clearCart() {
        cart = [];
        updateCartUI();
        orderFeedback.innerHTML = '<i class="fas fa-trash-alt"></i> Cart cleared.';
        orderFeedback.style.color = 'var(--text-muted)';
        setTimeout(() => { orderFeedback.innerHTML = ''; }, 2000);
      }

      // ---------- RENDER PRODUCTS ----------
      function renderProducts(category) {
        const filtered = category === 'all' ? products : products.filter(p => p.category === category);
        grid.innerHTML = '';
        filtered.forEach(p => {
          const discounted = p.discount > 0 ? (p.price * (1 - p.discount/100)).toFixed(2) : p.price.toFixed(2);
          const original = p.discount > 0 ? p.price.toFixed(2) : null;
          const card = document.createElement('div');
          card.className = 'product-card';
          card.innerHTML = `
            <div class="product-img"><img src="${p.img}" alt="${p.name}" loading="lazy"></div>
            <div class="product-title">${p.name}</div>
            <div class="product-category">${p.category}</div>
            <div class="product-price">$${discounted} ${original ? `<span>$${original}</span>` : ''}</div>
            ${p.discount > 0 ? `<span class="discount-tag">-${p.discount}%</span>` : ''}
            <div class="product-footer">
              <span style="font-size:0.75rem;color:var(--text-muted);"><i class="fas fa-truck"></i> free</span>
              <button class="btn-add" data-id="${p.id}"><i class="fas fa-plus"></i> Add</button>
            </div>
          `;
          grid.appendChild(card);
        });

        document.querySelectorAll('.btn-add').forEach(btn => {
          btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const id = parseInt(this.dataset.id);
            addToCart(id);
          });
        });
      }

      // ---------- CATEGORY FILTER ----------
      categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
          categoryBtns.forEach(b => b.classList.remove('active'));
          this.classList.add('active');
          const category = this.dataset.category;
          renderProducts(category);
        });
      });

      // ---------- TESTIMONIAL SLIDER ----------
      let currentTestimonial = 0;
      function updateTestimonial(index) {
        const t = testimonials[index];
        testimonialText.textContent = t.text;
        testimonialAuthor.textContent = t.author;
      }
      prevBtn.addEventListener('click', function() {
        currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
        updateTestimonial(currentTestimonial);
      });
      nextBtn.addEventListener('click', function() {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        updateTestimonial(currentTestimonial);
      });

      // ---------- FAQ ACCORDION ----------
      faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', function() {
          const isOpen = item.classList.contains('open');
          faqItems.forEach(i => i.classList.remove('open'));
          if (!isOpen) item.classList.add('open');
        });
      });

      // ---------- DARK / LIGHT MODE ----------
      themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark');
        const isDark = document.body.classList.contains('dark');
        themeLabel.textContent = isDark ? 'Light' : 'Dark';
        this.innerHTML = `<i class="fas ${isDark ? 'fa-sun' : 'fa-moon'}"></i> <span>${isDark ? 'Light' : 'Dark'}</span>`;
      });

      // ---------- CART ICON CLICK: redirect to order form ----------
      cartIcon.addEventListener('click', function() {
        document.getElementById('orderSection').scrollIntoView({ behavior: 'smooth' });
        // highlight the section briefly
        const section = document.getElementById('orderSection');
        section.style.transition = 'box-shadow 0.3s';
        section.style.boxShadow = '0 0 0 3px var(--palette-2)';
        setTimeout(() => {
          section.style.boxShadow = '';
        }, 1200);
      });

      // ---------- CLEAR CART ----------
      clearCartBtn.addEventListener('click', clearCart);

      // ---------- ORDER FORM (with delivery) ----------
      orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const address = document.getElementById('address').value.trim();
        const shoe = document.getElementById('shoeSelect').value;
        const qty = document.getElementById('quantity').value;

        if (!name || !email || !address) {
          orderFeedback.innerHTML = '<i class="fas fa-exclamation-circle"></i> Please fill in all fields.';
          orderFeedback.style.color = 'var(--palette-2)';
          return;
        }

        if (cart.length === 0) {
          orderFeedback.innerHTML = '<i class="fas fa-exclamation-circle"></i> Your cart is empty. Add some shoes first!';
          orderFeedback.style.color = 'var(--palette-2)';
          return;
        }

        // build order summary
        const cartSummary = cart.map(item => `${item.name} (${item.qty})`).join(', ');
        orderFeedback.innerHTML = `<i class="fas fa-check-circle"></i> ✅ Thank you ${name}! Your order (${cartSummary}) will be delivered to ${address} — FREE shipping!`;
        orderFeedback.style.color = '#2b7a3d';
        cart = [];
        updateCartUI();
        this.reset();
        document.getElementById('quantity').value = 1;
        setTimeout(() => {
          orderFeedback.innerHTML = '';
        }, 10000);
      });

      // ---------- INIT ----------
      renderProducts('all');
      updateTestimonial(0);
      updateCartUI();
    })();