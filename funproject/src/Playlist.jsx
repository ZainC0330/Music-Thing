import "./Playlist.css";
import PlaylistsPage from "./PlaylistsPage";
import Item from "./Item";
import ItemList from "./ItemList";
import { Music } from "./Music";
import { useEffect, useState } from "react";

function Playlist ({name,deleteAPlaylist, playListPathSetter, respectiveArtist, setRespectiveArtist, allPlaylists, setAllPlaylists, songToBeAdded, setSongToBeAdded}){

    const [playlistMusic, setPlaylistMusic] = useState([]);
    const [playlistBeingDeleted, setPlaylistBeingDeleted] = useState(false);

    let playlistBeingDeletedEnabler = playlistBeingDeleted;

    function deleteButtonHandler(){
        deleteAPlaylist(name);
    }

    if((((localStorage.getItem(name+"Key")))===null)){
        localStorage.setItem(name+"Key",JSON.stringify([]));
    }

    return(
        <div className="border-2 border-white">
            <div className="text-white text-2xl flex items-center py-2">
                <h1 className="flex-1 pl-2">{name}</h1>
                <button className="hover:brightness-50" onClick={deleteButtonHandler}>
                    <img className="h-10 pr-1" src="./public/delete.png" alt="delete"/>
                </button>
            </div>
            {
                (((JSON.parse(localStorage.getItem(name+"Key"))).length)>0)

                &&

                <ItemList music={JSON.parse(localStorage.getItem(name+"Key"))} itemListPathChanger={playListPathSetter} respectiveArtist = {respectiveArtist} setRespectiveArtist = {setRespectiveArtist} allPlaylists = {allPlaylists} setAllPlaylists = {setAllPlaylists} modalOpen={""} setModalOpen={""} matchingPlaylist = {name} playlistBeingDeleted = {playlistBeingDeleted} setPlaylistBeingDeleted = {setPlaylistBeingDeleted}/>
            }
        </div>
    );
}

export default Playlist;