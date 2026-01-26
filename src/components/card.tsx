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
        <div className='flex flex-col gap-6 rounded-lg bg-white drop-shadow-md h-95'>
            <img className="rounded-t-lg w-full h-47" src={flag}></img>
            <div className="flex flex-col gap-4 pl-5">
                <h2 className="font-extrabold text-lg">{name}</h2>
                <ul className="flex flex-col gap-1">
                    <li className="font-bold">Population: <span className="font-normal">{population.toLocaleString()}</span></li>
                    <li className="font-bold">Region:     <span className="font-normal">{region}</span></li>
                    <li className="font-bold">Capital:    <span className="font-normal">{capital}</span></li>
                </ul>
            </div>
        </div>
    );
};

export default Card;
