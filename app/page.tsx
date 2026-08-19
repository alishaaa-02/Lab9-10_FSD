import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-blue-950 px-5 py-4 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between">

          <h1 className="text-xl font-bold sm:text-2xl">
            ✈️ SkyTrack
          </h1>

          <div className="flex gap-4 text-sm sm:gap-6 sm:text-base">

            <Link
              href="/"
              className="hover:text-blue-300"
            >
              Home
            </Link>

            <Link
              href="/backend"
              className="hover:text-blue-300"
            >
              Backend
            </Link>

            <Link
              href="/frontend"
              className="hover:text-blue-300"
            >
              Frontend
            </Link>

          </div>

        </div>
      </nav>


      {/* Hero Section */}
      <section className="relative">

        <img
          src="/images/airplane.jpg"
          alt="Aircraft flying"
          className="h-[450px] w-full object-cover"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Hero text */}
        <div className="absolute inset-0 flex items-center justify-center px-5 text-center text-white">

          <div>

            <p className="mb-3 text-lg font-medium text-blue-200">
              WELCOME TO
            </p>

            <h2 className="text-4xl font-bold sm:text-5xl md:text-6xl">
              SkyTrack Aviation Academy
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-200 sm:text-xl">
              Pilot Training and Progress Tracking System
            </p>

            <p className="mx-auto mt-3 max-w-xl text-sm text-gray-300 sm:text-base">
              Explore training programs, register pilots, and
              track aviation training progress.
            </p>

            <Link
              href="/backend"
              className="mt-7 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Explore Training Programs
            </Link>

          </div>

        </div>

      </section>


      {/* About Section */}
      <section className="mx-auto max-w-6xl px-5 py-14">

        <div className="text-center">

          <h2 className="text-3xl font-bold text-blue-950">
            Your Journey to the Skies
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            SkyTrack provides a simple platform for exploring
            pilot training programs and managing pilot training
            information.
          </p>

        </div>


        {/* Three Features */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">

          <div className="rounded-xl bg-white p-6 text-center shadow-md">

            <div className="text-4xl">
              ✈️
            </div>

            <h3 className="mt-4 text-xl font-bold text-blue-900">
              Pilot Training
            </h3>

            <p className="mt-2 text-gray-600">
              Explore different aviation training programs
              designed for aspiring pilots.
            </p>

          </div>


          <div className="rounded-xl bg-white p-6 text-center shadow-md">

            <div className="text-4xl">
              📊
            </div>

            <h3 className="mt-4 text-xl font-bold text-blue-900">
              Progress Tracking
            </h3>

            <p className="mt-2 text-gray-600">
              Register pilots and track their training
              progress through the system.
            </p>

          </div>


          <div className="rounded-xl bg-white p-6 text-center shadow-md">

            <div className="text-4xl">
              🧑‍✈️
            </div>

            <h3 className="mt-4 text-xl font-bold text-blue-900">
              Pilot Management
            </h3>

            <p className="mt-2 text-gray-600">
              Maintain pilot information through a simple
              and responsive interface.
            </p>

          </div>

        </div>

      </section>


      {/* Backend / Frontend Section */}
      <section className="bg-blue-950 px-5 py-14">

        <div className="mx-auto max-w-6xl">

          <h2 className="text-center text-3xl font-bold text-white">
            Explore SkyTrack
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-center text-blue-200">
            See how the application handles training data
            and pilot registration.
          </p>


          <div className="mt-10 grid gap-8 md:grid-cols-2">


            {/* Backend Card */}
            <div className="overflow-hidden rounded-2xl bg-white shadow-lg">

              <img
                src="/images/pilot trainee aircraft1.jpg"
                alt="Pilot training"
                className="h-56 w-full object-cover"
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold text-blue-900">
                  Training Programs
                </h3>

                <p className="mt-3 text-gray-600">
                  Explore Private Pilot, Commercial Pilot,
                  Flight Instructor, and Instrument Rating
                  programs.
                </p>

                <Link
                  href="/backend"
                  className="mt-5 inline-block rounded-lg bg-blue-700 px-5 py-3 font-medium text-white hover:bg-blue-800"
                >
                  View Programs
                </Link>

              </div>

            </div>


            {/* Frontend Card */}
            <div className="overflow-hidden rounded-2xl bg-white shadow-lg">

              <img
                src="/images/simulator.jpg"
                alt="Pilot training and cockpit"
                className="h-56 w-full object-cover"
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold text-green-700">
                  Pilot Registration
                </h3>

                <p className="mt-3 text-gray-600">
                  Register pilots and enter their course and
                  training progress through an interactive form.
                </p>

                <Link
                  href="/frontend"
                  className="mt-5 inline-block rounded-lg bg-green-600 px-5 py-3 font-medium text-white hover:bg-green-700"
                >
                  Register Pilot
                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* Footer */}
      <footer className="bg-gray-950 px-5 py-6 text-center text-gray-400">

        <p>
          © 2026 SkyTrack Aviation Academy
        </p>

        <p className="mt-1 text-sm">
          Pilot Training & Progress Tracking System
        </p>

      </footer>

    </main>
  );
}