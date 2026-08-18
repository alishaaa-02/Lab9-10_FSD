const programs = [
  {
    id: 1,
    name: "Private Pilot License",
    duration: "6 Months",
    fee: "₹2,50,000",
    description:
      "Learn the fundamentals of flying and become a certified private pilot.",
  },
  {
    id: 2,
    name: "Commercial Pilot License",
    duration: "12 Months",
    fee: "₹6,50,000",
    description:
      "Advanced flight training for students aiming for a professional aviation career.",
  },
  {
    id: 3,
    name: "Flight Instructor Course",
    duration: "4 Months",
    fee: "₹1,80,000",
    description:
      "Develop the skills required to train and guide new pilot trainees.",
  },
  {
    id: 4,
    name: "Instrument Rating",
    duration: "3 Months",
    fee: "₹1,20,000",
    description:
      "Learn aircraft navigation and instrument-based flying techniques.",
  },
];

export async function GET() {
  return Response.json(programs);
}