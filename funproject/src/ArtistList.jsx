import { Artists } from "./Artists";
import "./ArtistList.css";
import { useState } from "react";
import { Link } from 'react-router-dom';

function ArtistList({artistIdTrackerNumber,artistIdTrackerNumberSetter,enteredSearch,respectiveArtist,setRespectiveArtist}){

    let artists = Artists.map((item) => {
        if(artistIdTrackerNumber<=item.id && item.id<=artistIdTrackerNumber+3){
            return <div className="mx-1">
                <Link className="" to="/ArtistPage" onClick={() => {setRespectiveArtist(item)}}>
                    <div className="">
                        <img className="w-50 rounded-full" src={item.picture} alt=""/>
                        <h1 className="text-white text-left truncate max-w-50">{item.name}</h1>
                    </div>
                </Link>
            </div>
        }
    });

    const clickLeftHandler = () => {
        if(artistIdTrackerNumber===1){
            artistIdTrackerNumberSetter(Artists.length-3);
        }
        else{
            artistIdTrackerNumberSetter(artistIdTrackerNumber-1);
        }
    }

    const clickRightHandler = () =>{
        if(artistIdTrackerNumber===Artists.length-3){
            artistIdTrackerNumberSetter(1);
        }
        else{
            artistIdTrackerNumberSetter(artistIdTrackerNumber+1);
        }
    }
    
    return(
        <div>
            <div className="flex justify-center items-center">
                <button className="text-white text-2xl whitespace-nowrap w-20 h-20 clickArrow hoverOverArrow hover:brightness-75 active:brightness-50" onClick={clickLeftHandler}><img src="./public/leftarrow.png" alt="left arrow"/></button>
                {artists}
                <button className="text-white text-2xl whitespace-nowrap w-20 h-20 clickArrow hoverOverArrow hover:brightness-75 active:brightness-50" onClick={clickRightHandler}><img src="./public/rightarrow.png" alt="right arrow"/></button>
            </div>
        </div>
    );
}

export default ArtistList;