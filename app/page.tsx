export default function Home() {
  const collections = [
    {
      title: "Indian Suits",
      description: "Elegant everyday and occasion wear",
      image:
        "https://images.unsplash.com/photo-1583391733981-8492c2d3ed82?auto=format&fit=crop&w=900&q=85",
    },
    {
      title: "Lehengas",
      description: "Traditional bridal and celebration collections",
      image:
        "https://images.unsplash.com/photo-1594552072238-b8a33785b709?auto=format&fit=crop&w=900&q=85",
    },
    {
      title: "Jewellery",
      description: "Statement necklaces and festive accessories",
      image:
        "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85",
    },
  ];

  const products = [
    {
      name: "Rose Embroidered Suit",
      category: "Indian Suit",
      price: "£89",
      image:
        "https://images.unsplash.com/photo-1583391733981-8492c2d3ed82?auto=format&fit=crop&w=800&q=85",
    },
    {
      name: "Maroon Celebration Lehenga",
      category: "Lehenga",
      price: "£249",
      image:
        "https://images.unsplash.com/photo-1594552072238-b8a33785b709?auto=format&fit=crop&w=800&q=85",
    },
    {
      name: "Gold Bridal Jewellery Set",
      category: "Jewellery",
      price: "£129",
      image:
        "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=85",
    },
  ];

  return (
    <main>
      <header className="header">
        <div className="header-inner">
          <a className="brand" href="#">
            <span>Priya</span>
            <small>Creation Derby</small>
          </a>

          <nav className="nav" aria-label="Main navigation">
            <a href="#collections">Collections</a>
            <a href="#suits">Indian Suits</a>
            <a href="#jewellery">Jewellery</a>
          </nav>

          <a className="enquiry-button" href="#contact">
            Make an Enquiry
          </a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">Derby · United Kingdom</p>
          <h1>Indian elegance for every celebration.</h1>
          <p className="hero-text">
            Discover beautifully crafted Indian suits and jewellery for weddings,
            festivals and special occasions.
          </p>
          <a className="primary-button" href="#collections">
            Explore Collections
          </a>
        </div>
      </section>

      <section className="section" id="collections">
        <div className="section-heading">
          <p className="eyebrow">Curated for you</p>
          <h2>Shop our collections</h2>
        </div>

        <div className="collection-grid">
          {collections.map((collection) => (
            <article className="collection-card" key={collection.title}>
              <img src={collection.image} alt={collection.title} />
              <div className="collection-overlay">
                <h3>{collection.title}</h3>
                <p>{collection.description}</p>
                <a href="#featured">View Collection →</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section featured" id="featured">
        <div className="section-heading">
          <p className="eyebrow">New arrivals</p>
          <h2>Featured pieces</h2>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.name}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>
              <p className="product-category">{product.category}</p>
              <h3>{product.name}</h3>
              <div className="product-footer">
                <strong>{product.price}</strong>
                <a href="#contact">Enquire</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="occasion-banner">
        <div>
          <p className="eyebrow">Weddings & celebrations</p>
          <h2>Find your perfect occasion piece.</h2>
        </div>
        <a className="primary-button" href="#contact">
          Contact Us
        </a>
      </section>

      <section className="section trust" aria-label="Shopping benefits">
        <article>
          <h3>Personal Assistance</h3>
          <p>Get help choosing sizes, colours and complete occasion looks.</p>
        </article>
        <article>
          <h3>UK Delivery</h3>
          <p>Secure nationwide delivery across the United Kingdom.</p>
        </article>
        <article>
          <h3>Easy Enquiries</h3>
          <p>Ask about availability, sizing, alterations and custom requests.</p>
        </article>
      </section>

      <section className="contact" id="contact">
        <p className="eyebrow">Visit or enquire</p>
        <h2>Priya Creation Derby</h2>
        <p>Indian suits · Lehengas · Jewellery · Occasion wear</p>
        <div className="contact-actions">
          <a className="primary-button" href="tel:+44">
            Call Us
          </a>
          <a
            className="outline-button"
            href="mailto:hello@priyacreation.co.uk"
          >
            Email Us
          </a>
        </div>
      </section>
    </main>
  );
}
