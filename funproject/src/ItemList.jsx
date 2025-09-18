import { Music } from "./Music"
import { Artists } from "./Artists";
import Item from "./Item"
import { useState } from "react";

function ItemList({music, itemListPathChanger, respectiveArtist, setRespectiveArtist, allPlaylists, setAllPlaylists, songToBeAdded, setSongToBeAdded, modalOpen, setModalOpen, matchingPlaylist, playlistBeingDeleted, setPlaylistBeingDeleted}){

    const items = music.map((item) => {
        return <Item title={item.title} artist={item.artist} art={item.art} music={item.music} itemPathChanger={itemListPathChanger} respectiveArtist = {respectiveArtist} setRespectiveArtist = {setRespectiveArtist} allPlaylists = {allPlaylists} setAllPlaylists = {setAllPlaylists} songToBeAdded = {songToBeAdded} setSongToBeAdded = {setSongToBeAdded} modalOpen={modalOpen} setModalOpen={setModalOpen} matchingPlaylist = {matchingPlaylist} playlistBeingDeleted = {playlistBeingDeleted} setPlaylistBeingDeleted = {setPlaylistBeingDeleted}/>
    });

    return(
        <div>
            <div className="grid place-items-center grid-cols-6 px-16 pt-4 pb-24">
                {items}
            </div>
        </div>
    );
}

export default ItemList;