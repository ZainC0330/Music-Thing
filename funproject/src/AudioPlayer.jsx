import { useState } from "react";
import Item from "./Item";

function AudioPlayer({path}){
    
    return(
        <div className="fixed bottom-0 left-0 right-0 flex justify-center bg-black border-t-2 border-t-gray-700">
            <audio className="w-136 m-2 border-2 border-gray-700 rounded-full" src={path} controls autoPlay></audio>{/*Audio files need to be placed in the public folder.*/}
        </div>
    );
}

export default AudioPlayer;