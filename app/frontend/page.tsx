"use client";

import Link from "next/link";
import { useState } from "react";

type Pilot = {
  id: number;
  name: string;
  email: string;
  course: string;
  progress: number;
};

export default function FrontendPage() {

  // ============================
  // FORM DATA
  // ============================

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("Private Pilot License");
  const [progress, setProgress] = useState("");


  // ============================
  // ALL REGISTERED PILOTS
  // ============================

  const [pilots, setPilots] = useState<Pilot[]>([]);


  // ============================
  // FORM SUBMISSION
  // ============================

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {

    event.preventDefault();


    // Create new pilot

    const newPilot: Pilot = {
      id: Date.now(),
      name: name,
      email: email,
      course: course,
      progress: Number(progress),
    };


    // Add new pilot to existing pilots

    setPilots((oldPilots) => [
      ...oldPilots,
      newPilot,
    ]);


    // Clear form

    setName("");
    setEmail("");
    setCourse("Private Pilot License");
    setProgress("");

  };


  return (

    <main className="min-h-screen bg-gray-100">


      {/* ================================= */}
      {/* NAVIGATION BAR */}
      {/* ================================= */}

      <nav className="bg-blue-950 px-5 py-4 text-white">

        <div className="mx-auto flex max-w-6xl items-center justify-between">

          <Link
            href="/"
            className="text-xl font-bold sm:text-2xl"
          >
            ✈️ SkyTrack
          </Link>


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
              className="font-semibold text-blue-300"
            >
              Frontend
            </Link>

          </div>

        </div>

      </nav>


      {/* ================================= */}
      {/* HEADER */}
      {/* ================================= */}

      <section className="bg-blue-900 px-5 py-12 text-center text-white">

        <div className="mx-auto max-w-3xl">

          <div className="text-5xl">
            ✈️
          </div>

          <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
            Pilot Registration
          </h1>

          <p className="mt-3 text-blue-200">
            Register pilots and track their aviation training progress.
          </p>

        </div>

      </section>


      {/* ================================= */}
      {/* MAIN CONTENT */}
      {/* ================================= */}

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">


        {/* ================================= */}
        {/* REGISTRATION FORM */}
        {/* ================================= */}

        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-lg sm:p-8">

          <div className="text-center">

            <div className="text-5xl">
              🧑‍✈️
            </div>

            <h2 className="mt-4 text-2xl font-bold text-blue-900 sm:text-3xl">
              Register New Pilot
            </h2>

            <p className="mt-2 text-gray-600">
              Enter the pilot details below.
            </p>

          </div>


          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >


            {/* ================= NAME ================= */}

            <div>

              <label className="mb-2 block font-medium text-gray-700">
                Pilot Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
                placeholder="Enter pilot name"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />

            </div>


            {/* ================= EMAIL ================= */}

            <div>

              <label className="mb-2 block font-medium text-gray-700">
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                placeholder="Enter email address"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />

            </div>


            {/* ================= COURSE ================= */}

            <div>

              <label className="mb-2 block font-medium text-gray-700">
                Training Course
              </label>

              <select
                value={course}
                onChange={(event) =>
                  setCourse(event.target.value)
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              >

                <option value="Private Pilot License">
                  Private Pilot License
                </option>

                <option value="Commercial Pilot License">
                  Commercial Pilot License
                </option>

                <option value="Instrument Rating">
                  Instrument Rating
                </option>

                <option value="Flight Instructor Course">
                  Flight Instructor Course
                </option>

              </select>

            </div>


            {/* ================= PROGRESS ================= */}

            <div>

              <label className="mb-2 block font-medium text-gray-700">
                Training Progress (%)
              </label>

              <input
                type="number"
                min="0"
                max="100"
                value={progress}
                onChange={(event) =>
                  setProgress(event.target.value)
                }
                placeholder="Enter progress"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />

            </div>


            {/* ================= BUTTON ================= */}

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
            >
              Register Pilot
            </button>

          </form>

        </div>


        {/* ================================= */}
        {/* REGISTERED PILOTS */}
        {/* ================================= */}

        <section className="mt-12">

          <div className="text-center">

            <h2 className="text-2xl font-bold text-blue-950 sm:text-3xl">
              Registered Pilots
            </h2>

            <p className="mt-2 text-gray-600">
              All pilot records submitted through the form.
            </p>

          </div>


          {/* ================================= */}
          {/* NO PILOTS */}
          {/* ================================= */}

          {pilots.length === 0 && (

            <div className="mx-auto mt-8 max-w-xl rounded-xl bg-white p-8 text-center shadow-md">

              <div className="text-4xl">
                ✈️
              </div>

              <p className="mt-3 text-gray-500">
                No pilot has been registered yet.
              </p>

            </div>

          )}


          {/* ================================= */}
          {/* ALL PILOT CARDS */}
          {/* ================================= */}

          {pilots.length > 0 && (

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {pilots.map((pilot) => (

                <div
                  key={pilot.id}
                  className="rounded-2xl bg-white p-6 shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
                >


                  {/* Top section */}

                  <div className="flex items-center justify-between">

                    <div className="text-4xl">
                      ✈️
                    </div>


                    {/* Status */}

                    <span
                      className={
                        pilot.progress === 100
                          ? "rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700"
                          : "rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700"
                      }
                    >

                      {pilot.progress === 100
                        ? "Completed"
                        : "In Training"}

                    </span>

                  </div>


                  {/* Pilot Name */}

                  <h3 className="mt-5 text-2xl font-bold text-blue-900">
                    {pilot.name}
                  </h3>


                  {/* Email */}

                  <p className="mt-1 text-gray-500">
                    {pilot.email}
                  </p>


                  {/* Course */}

                  <div className="mt-6">

                    <p className="text-sm text-gray-500">
                      Training Course
                    </p>

                    <p className="mt-1 font-semibold text-gray-800">
                      {pilot.course}
                    </p>

                  </div>


                  {/* Progress */}

                  <div className="mt-6">

                    <div className="flex justify-between">

                      <span className="text-sm text-gray-500">
                        Training Progress
                      </span>

                      <span className="font-semibold text-blue-700">
                        {pilot.progress}%
                      </span>

                    </div>


                    {/* Progress Bar */}

                    <div className="mt-2 h-3 w-full rounded-full bg-gray-200">

                      <div
                        className="h-3 rounded-full bg-blue-600"
                        style={{
                          width: `${Math.min(
                            Math.max(
                              pilot.progress,
                              0
                            ),
                            100
                          )}%`,
                        }}
                      />

                    </div>

                  </div>


                </div>

              ))}

            </div>

          )}

        </section>

      </section>


      {/* ================================= */}
      {/* FOOTER */}
      {/* ================================= */}

      <footer className="bg-blue-950 px-5 py-6 text-center text-blue-200">

        <p>
          © 2026 SkyTrack Aviation Academy
        </p>

      </footer>


    </main>

  );
}