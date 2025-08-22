const Newsletter = () => {
  return (
    <section className="py-20 bg-ivory-background">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-deep-green mb-4">Stay in the Loop</h2>
          <p className="text-lg text-deep-green/80 mb-8">
            Join our newsletter to receive exclusive offers, style inspiration, and a first look at our new collections.
          </p>
          <form className="flex max-w-lg mx-auto shadow-lg">
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full px-6 py-3 text-deep-green focus:outline-none focus:ring-2 focus:ring-gold-accent rounded-l-md"
              aria-label="Email address"
            />
            <button
              type="submit"
              className="bg-deep-green text-ivory-background px-8 py-3 rounded-r-md font-semibold hover:bg-gold-accent hover:text-deep-green transition-colors duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
