import './Top.css'
import { useState } from 'react';
import Logo from './Logo';

function Top({changeInSearch,enteredText,setEnteredText}){
    return(
        <div className='bg-black flex items-center p-8 border-b-2 border-b-gray-700 space-x-4 fixed top-0 right-0 left-0 z-10'>
            <div>
                <Logo/>
            </div>
            <div className='flex justify-center flex-1'>
                <input className = 'border-2 border-gray-700 text-white w-148 rounded-xl px-1 py-2 bg-gray-900 text-lg pl-2 flex-1' type="text" placeholder={"Search"} value={enteredText} onChange={changeInSearch}/>
                <button onClick={() => {
                    setEnteredText(""); 
                    changeInSearch(event);
                    }} className='border-2 border-gray-700 text-white rounded-xl px-2 py-2 bg-gray-900 text-lg ml-2 hover:bg-gray-800 active:bg-gray-600'>Clear</button>
            </div>
            <div>
                <a href="/">
                    <div className='flex items-center'>
                        <img className="w-14 h-14" src="./public/homeicon.png" alt="" />
                        <h1 className='text-white text-md'>Home</h1>
                    </div>
                </a>
            </div>
            <div>
                <a href="/Playlists">
                    <div className='flex items-center'>
                        <img className="w-14 h-14" src="./public/playlisticon.png" alt="" />
                        <h1 className='text-white text-md'>Playlists</h1>
                    </div>
                </a>
            </div>
        </div>
    );
}

export default Top;