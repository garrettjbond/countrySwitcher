import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';



const Input = () => {
    return (
        <div className='w-full flex justify-start items-center rounded-md h-14 gap-5 drop-shadow-md px-8 my-6 bg-white'>
            <FontAwesomeIcon icon={faMagnifyingGlass} className='text-blue-400' />
            <input placeholder='Search for a country...' className='text-sm'/>
        </div>

    );
};

export default Input;
