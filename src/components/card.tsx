interface CardProps {
    flag: string;
    name: string;
    population: string;
    region: string;
    capital: string;
}

const Card = ({
    flag,
    name,
    population,
    region,
    capital,
}: CardProps) => {
    return (
        <div className='flex flex-col gap-4 justify-start rounded-md bg-white drop-shadow-md h-96'>
            <div className="bg-red-400 rounded-t-md h-1/2 w-full">{flag}</div>
            <div className="flex flex-col gap-4 pl-5 pt-3 pb-6">
                <h2 className="font-extrabold">{name}</h2>
                <ul className="flex flex-col">
                    <li className="font-bold">Population: <span className="font-normal">{population}</span></li>
                    <li className="font-bold">Region:     <span className="font-normal">{region}</span></li>
                    <li className="font-bold">Capital:    <span className="font-normal">{capital}</span></li>
                </ul>
            </div>
        </div>
    );
};

export default Card;
