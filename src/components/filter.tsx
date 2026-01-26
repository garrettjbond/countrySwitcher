import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleDown } from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';

const Filter = () => {
    const [isDisplayVisible, setIsDisplayVisible] = useState<boolean>(false);

    const toggle = () => {
        setIsDisplayVisible(prev => !prev)
    }

    return (
        <div className='relative flex flex-col w-full text-sm'>
            <button onClick={toggle} className='flex justify-between items-center rounded-md drop-shadow-md bg-white w-3/5 h-15 mt-5 px-6 text-size-5 font-size '>
                Filter by Region<FontAwesomeIcon icon={faAngleDown} className='text-grey-950' />
            </button>
            {
                isDisplayVisible && 
                <ul className='absolute top-full flex flex-col gap-2 bg-white rounded-md drop-shadow-md w-3/5 py-5 px-8 mt-1 z-1'>
                    <li className=''>Africa</li>
                    <li className=''>America</li>
                    <li className=''>Asia</li>
                    <li className=''>Europe</li>
                    <li className=''>Oceania</li>
                </ul>
            }

        </div>
    );
};

export default Filter;
