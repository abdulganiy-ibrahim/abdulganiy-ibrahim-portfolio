import AboutCard from "./AboutCard";

export default function AboutText() {
  return (
    <>
      <p className="text-sm text-primary font-semibold">About me</p>

      <div className="space-y-4 mt-2">
        <h1 className="text-4xl xl:text-5xl font-bold font-heading">I Build Backends I'd Trust With Real Data</h1>

        <p className="text-sm xl:text-lg text-gray-600">
           I got into development through the frontend: HTML, CSS, React. But what pulled me in deeper was the backend: how data gets structured, who's allowed to touch what, and why one schema decision saves you six months later. On Sellora, that meant keeping every store's data scoped to its owner from the start. With Hostel Booking, I wanted to know what happens when many students go for the last space at once, and make sure only one gets it.
          <br></br>
           These days I work in C# and ASP.NET Core, maintaining a live application I didn't write. It has taught me to read and understand before I change anything. I'm still early in my career, but I don't treat that as an excuse to skip the hard parts. I'd rather spend an extra day getting authorization right than ship something that "works" until it doesn't.
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2">
        <AboutCard />
      </div>
    
    </>
  )
}