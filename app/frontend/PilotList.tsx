"use client";

import { useEffect, useState } from "react";

type Pilot = {
  id: number;
  name: string;
  email: string;
  course: string;
  progress: number;
};

export default function PilotList() {

  // Store registered pilots
  const [pilots, setPilots] = useState<Pilot[]>([]);

  // Form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("Private Pilot License");
  const [progress, setProgress] = useState("0");

  // Load saved pilots when page opens
  useEffect(() => {

    const savedPilots = localStorage.getItem("skytrackPilots");

    if (savedPilots) {
      setPilots(JSON.parse(savedPilots));
    }

    // Fetch frontend API
    fetch("/api/pilots")
      .then((response) => response.json())
      .then((data) => {
        console.log("Frontend API data:", data);
      })
      .catch((error) => {
        console.log("API Error:", error);
      });

  }, []);


  // Save pilots whenever the list changes
  useEffect(() => {

    localStorage.setItem(
      "skytrackPilots",
      JSON.stringify(pilots)
    );

  }, [pilots]);


  // Register pilot
  function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {

    event.preventDefault();

    if (name.trim() === "") {
      alert("Please enter pilot name.");
      return;
    }

    if (email.trim() === "") {
      alert("Please enter email.");
      return;
    }

    const progressValue = Number(progress);

    if (progressValue < 0 || progressValue > 100) {
      alert("Progress must be between 0 and 100.");
      return;
    }


    const newPilot: Pilot = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      course: course,
      progress: progressValue,
    };


    console.log("Adding pilot:", newPilot);


    // Add new pilot
    setPilots((currentPilots) => [
      ...currentPilots,
      newPilot,
    ]);


    // Clear form
    setName("");
    setEmail("");
    setCourse("Private Pilot License");
    setProgress("0");

  }


  return (
    <div>

      {/* ================= FORM ================= */}

      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-lg sm:p-8">

        <div className="text-center">

          <div className="text-5xl">
            🧑‍✈️
          </div>

          <h2 className="mt-3 text-2xl font-bold text-blue-900 sm:text-3xl">
            Register New Pilot
          </h2>

          <p className="mt-2 text-gray-600">
            Enter the pilot details to create a training record.
          </p>

        </div>


        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >

          {/* Pilot Name */}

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


          {/* Email */}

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


          {/* Course */}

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

              <option value="Flight Instructor Course">
                Flight Instructor Course
              </option>

              <option value="Instrument Rating">
                Instrument Rating
              </option>

            </select>

          </div>


          {/* Progress */}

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
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />

          </div>


          {/* Submit */}

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
          >
            Register Pilot
          </button>

        </form>

      </div>


      {/* ================= REGISTERED PILOTS ================= */}

      <section className="mt-12">

        <div className="text-center">

          <h2 className="text-2xl font-bold text-blue-950 sm:text-3xl">
            Registered Pilots
          </h2>

          <p className="mt-2 text-gray-600">
            Pilot records created through the registration form.
          </p>

        </div>


        {/* No pilots */}

        {pilots.length === 0 && (

          <div className="mx-auto mt-8 max-w-xl rounded-xl bg-white p-8 text-center shadow-md">

            <div className="text-4xl">
              ✈️
            </div>

            <p className="mt-3 text-gray-500">
              No pilot records added yet.
            </p>

          </div>

        )}


        {/* Pilot cards */}

        {pilots.length > 0 && (

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {pilots.map((pilot) => (

              <div
                key={pilot.id}
                className="rounded-xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
              >

                {/* Icon + Status */}

                <div className="flex items-center justify-between">

                  <span className="text-3xl">
                    ✈️
                  </span>

                  <span
                    className={
                      pilot.progress === 100
                        ? "rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700"
                        : "rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700"
                    }
                  >
                    {pilot.progress === 100
                      ? "Completed"
                      : "In Training"}
                  </span>

                </div>


                {/* Name */}

                <h3 className="mt-4 text-xl font-bold text-blue-900">
                  {pilot.name}
                </h3>


                {/* Email */}

                <p className="mt-1 text-sm text-gray-500">
                  {pilot.email}
                </p>


                {/* Course */}

                <div className="mt-5">

                  <p className="text-sm text-gray-500">
                    Training Course
                  </p>

                  <p className="mt-1 font-semibold text-gray-800">
                    {pilot.course}
                  </p>

                </div>


                {/* Progress */}

                <div className="mt-5">

                  <div className="flex justify-between text-sm">

                    <span className="text-gray-500">
                      Progress
                    </span>

                    <span className="font-semibold text-blue-700">
                      {pilot.progress}%
                    </span>

                  </div>


                  <div className="mt-2 h-2.5 w-full rounded-full bg-gray-200">

                    <div
                      className="h-2.5 rounded-full bg-blue-600"
                      style={{
                        width: `${pilot.progress}%`,
                      }}
                    />

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

    </div>
  );
}