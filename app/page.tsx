export default function Home() {
  return (
    <main className="min-h-screen bg-slate-200 flex justify-center py-20">
      <div className="w-full max-w-4xl px-6">
        <h1 className="text-3xl font-semibold text-slate-800 mb-10">
          Events
        </h1>

        <div className="space-y-6">

          {/* Card 1 */}
          <EventCard
            date="TODAY"
            time="17:00"
            title="Bergen International Film Festival"
            description="Films from all over the world gather all film enthusiasts for unique moments at the Bergen International Film Festival."
            bg="bg-blue-100"
          />

          {/* Card 2 */}
          <EventCard
            date="22 - 31 OCT"
            time="10:00"
            title="Wool week"
            description="ULLVEKA 2021 will be held for the eighth time in the period 22 - 31 October 2021, and will take place in the entire Bergen region."
            bg="bg-purple-100"
            buttonDark
          />

          {/* Card 3 */}
          <EventCard
            date="22 - 31 OCT"
            time="19:00"
            title="Light park at Bergenhus Fortress"
            description="LUMAGICA - a magical experience for young and old at Bergenhus Fortress, 12 November to 19 December 2021."
            bg="bg-red-100"
          />

          {/* Card 4 */}
          <EventCard
            date="13 - 31 DEC"
            time="10:00"
            title="Gingerbread City 2021"
            description="The world's largest Gingerbread Town can be found in the Xhibition shopping center, right in the center of Bergen."
            bg="bg-green-100"
          />

        </div>
      </div>
    </main>
  );
}

type EventCardProps = {
  date: string;
  time: string;
  title: string;
  description: string;
  bg: string;
  buttonDark?: boolean;
};

function EventCard({
  date,
  time,
  title,
  description,
  bg,
  buttonDark,
}: EventCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 flex items-center justify-between">

      {/* Left Section */}
      <div className="flex items-center gap-6">
        <div className={`w-28 h-28 rounded-xl flex flex-col items-center justify-center text-center ${bg}`}>
          <span className="text-sm font-medium text-slate-600">
            {date}
          </span>
          <span className="text-2xl font-semibold text-slate-800">
            {time}
          </span>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-slate-800">
            {title}
          </h2>
          <p className="text-slate-500 mt-2 max-w-xl">
            {description}
          </p>
        </div>
      </div>

      {/* Button */}
      <button
        className={`px-5 py-2 rounded-full text-sm font-medium transition 
        ${buttonDark 
          ? "bg-black text-white hover:bg-gray-800" 
          : "text-slate-600 hover:text-black"}`}
      >
        + Add to calendar
      </button>

    </div>
  );
}