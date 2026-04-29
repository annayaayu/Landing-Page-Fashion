    // Product tabs
    document.querySelectorAll('.tab-btn').forEach(tab => {
      tab.addEventListener('click', function () {
        document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
      });
    });

    // Auto scroll best seller
    const sellerScroll = document.getElementById('sellerScroll');
    let scrollAmount = 0;
    setInterval(() => {
      if (sellerScroll && sellerScroll.scrollWidth > sellerScroll.clientWidth) {
        scrollAmount += 270;
        if (scrollAmount >= sellerScroll.scrollWidth - sellerScroll.clientWidth) {
          scrollAmount = 0;
        }
        sellerScroll.scrollTo({ left: scrollAmount, behavior: 'smooth' });
      }
    }, 3000);

  // Our product
  const tabs = document.querySelectorAll('.tab-btn');
  const contents = {
    hot: document.getElementById('product-hot'),
    sale: document.getElementById('product-sale'),
    trending: document.getElementById('product-trending'),
    new: document.getElementById('product-new')
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', function () {

      tabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');

      Object.values(contents).forEach(c => c.classList.add('d-none'));

      const target = this.dataset.tab;
      contents[target].classList.remove('d-none');
    });
  });