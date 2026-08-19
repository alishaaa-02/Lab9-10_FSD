async function getPrograms() {
  const response = await fetch(
    "http://localhost:3001/api/programs"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch training programs");
  }

  return response.json();
}

export default async function BackendPage() {
  const programs = await getPrograms();

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-10">

      <div className="mx-auto max-w-6xl">

        <h1 className="text-center text-3xl font-bold text-blue-900 sm:text-4xl">
          Pilot Training Programs
        </h1>

        <p className="mx-auto mt-3 max-w-2xl text-center text-gray-600">
          Training programs fetched from the server.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {programs.map((program: any) => (

            <div
              key={program.id}
              className="rounded-xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >

              <h2 className="text-xl font-bold text-blue-900">
                {program.name}
              </h2>

              <p className="mt-3 text-gray-600">
                {program.description}
              </p>

              <div className="mt-4 space-y-2 text-gray-700">

                <p>
                  <span className="font-semibold">
                    Duration:
                  </span>{" "}
                  {program.duration}
                </p>

                <p>
                  <span className="font-semibold">
                    Fee:
                  </span>{" "}
                  {program.fee}
                </p>

              </div>

              <button
                className="mt-5 rounded-lg bg-blue-700 px-4 py-2 text-white hover:bg-blue-800"
              >
                View Program
              </button>

            </div>

          ))}

        </div>

      </div>

    </main>
  );
}