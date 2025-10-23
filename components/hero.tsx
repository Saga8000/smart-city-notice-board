export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
      <div className="container-custom">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Stay Connected with Your City</h1>
          <p className="text-lg md:text-xl text-blue-100 mb-8 text-balance">
            Get real-time updates on events, alerts, and important announcements from your smart city.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-6 py-3 bg-accent text-white rounded-lg hover:bg-orange-600 transition font-semibold">
              Explore Events
            </button>
            <button className="px-6 py-3 bg-white text-primary rounded-lg hover:bg-neutral-100 transition font-semibold">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
