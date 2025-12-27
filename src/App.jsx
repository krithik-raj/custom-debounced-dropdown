import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

const fruitArray = [
  "Strawberry",
  "Banana",
  "Apple",
  "Blueberry",
  "Pomegranate",
  "Kiwi",
  "Dragon fruit",
  "Grapes",
  "Persimmon",
];

function App() {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState(fruitArray);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const filter = fruitArray.filter((item) =>
        item.toLowerCase().includes(search.toLowerCase())
      );
      setResult(filter);
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="relative max-w-72" onClick={() => setOpen(!open)}>
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setOpen(true);
          }}
          className="bg-white px-2 text-black mb-1"
          onClick={() => setOpen(true)}
        />
        <ChevronDown size={24} className="top-0 right-0 text-black absolute" />

        {open && (
          <div className="bg-white absolute min-h-0 w-full text-black px-2 overflow-y-auto">
            <ul>
              {result.map((fruit, i) => (
                <li
                  className="hover:bg-gray-200 cursor-pointer"
                  key={i}
                  onClick={() => setSearch(fruit)}
                >
                  {fruit}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
