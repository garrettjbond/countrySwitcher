import './App.css'
import Navbar from './components/navbar'
import Input from './components/input'
import Filter from './components/filter'
import Card from './components/card'
import { useEffect, useState } from 'react'

function App() {
  interface Country {
  name: {
    common: string;
    official: string;
    nativeName?: any;
  };
  capital: string[];
  population: string;
  region: string;
  flags: {
    png: string;
    svg: string;
    alt: string;
  };
}

  const [countryRoster, setCountryRoster] = useState<Country[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchCountryList = async () => {
      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags",
          { signal: controller.signal }
        );

        if (!res.ok) throw new Error("Request failed");

        const data: Country[] = await res.json();
        setCountryRoster(data);
        console.log('Countries:', data);
        setError(null);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError("Failed to load countries");
      }
    };
    console.log(error);
    fetchCountryList();

    return () => controller.abort();
  }, []);

  return (
    <>
      <Navbar />
      <div className='mx-5'>
        <Input />
        <Filter />
        <div className='flex flex-col mx-8 mt-8 mb-16 gap-12'>
          {countryRoster.map(item => (
            <Card flag={item.flags.png} name={item.name.common} population={item.population} region={item.region} capital={item.capital[0]}></Card>
          ))}
        </div>
      </div>
    </>
  )
}

export default App
