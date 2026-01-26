import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMoon } from '@fortawesome/free-regular-svg-icons';



const Navbar = () => {

    return (
        <div className="flex justify-between items-center h-20 w-full shadow-md px-5 bg-white">
            <h1 className="font-bold text-sm">Where in the world?</h1>

            <button className="font-lightbold text-xs">
                <span className="px-1">
                    <FontAwesomeIcon icon={faMoon} className='text-red-400' />
                </span>
            </button>
        </div>
    );
};

export default Navbar;
