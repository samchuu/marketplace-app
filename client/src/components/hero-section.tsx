import SearchBar from "./search-bar"

export default function HeroSection() {
  return (
    <section className="relative left-1/2 right-1/2 -mx-[50vw] w-screen mb-16">
      <div className="bg-linear-to-br from-gray-400 via-gray-300 to-gray-200">
        <div className="max-w-lg lg:max-w-2xl mx-auto text-center py-32 px-6">
          <h1 className="text-4xl md:text-4xl lg:text-5xl font-semibold">Discover. Sell. Connect.</h1>
          <p className="text-base md:text-lg mt-4 md:mt-6">
            Explore items your neighbors are selling or list your own in seconds. Connect with your local community and make every item
            count.
          </p>
          <SearchBar />
        </div>
      </div>
    </section>
  )
}
