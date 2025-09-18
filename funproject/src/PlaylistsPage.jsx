import { useEffect, useState } from "react";
import Playlist from "./Playlist";
import Top from "./Top";
import Item from "./Item";
import AudioPlayer from "./AudioPlayer";
import { createPortal } from "react-dom";

function PlaylistsPage({respectiveArtist, setRespectiveArtist, allPlaylists, setAllPlaylists, songToBeAdded, setSongToBeAdded}){

    const [playlists, setPlaylists] = useState([]);
    const [searchResults, setSearchResults] = useState([]);
    const [popup, setPopup] = useState(false);
    const [searchedText, setSearchedText] = useState("");
    const [searchPopup, setSearchPopup] = useState(true);
    const [deletionOccurence, setDeletionOccurence] = useState(false);
    const [playlistMusicPath, setPlaylistMusicPath] = useState("");
    const [createPlaylistModalOpen, setCreatePlaylistModalOpen] = useState(false);

    function beginMakingNewPlaylist(){
        setCreatePlaylistModalOpen(true);
    }

    function removeAPlaylist(forDeletion){
        setPlaylists(playlists.filter(playlist =>{
            return(playlist!==forDeletion);
        }));
        localStorage.removeItem(forDeletion+"Key");
        setDeletionOccurence(true);
    }
    
    function createNewPlaylist(){
        if(document.getElementById("new playlist name").value.replace(/\s+/g, ' ').trim()!=="" && !playlists.includes(document.getElementById("new playlist name").value.replace(/\s+/g, ' ').trim())){
            const newPlaylist = document.getElementById("new playlist name").value.trim();
            document.getElementById("new playlist name").value = "";
            setPlaylists([...playlists, newPlaylist]);{/*This is how to add onto an array with state.*/}
            setCreatePlaylistModalOpen(false);
        }
        else{
            if(document.getElementById("new playlist name").value.replace(/\s+/g, ' ').trim()==""){
                alert("Playlist Name Can Not Be Blank.");
            }
            if(playlists.includes(document.getElementById("new playlist name").value.replace(/\s+/g, ' ').trim())){
                alert("Playlist Name Can Not Be The Same As Another Playlist.");
            }
        }
    }

    function changeOnSearch(){
        if(event.target.value.trim()===""){
            setSearchPopup(true);
        }
        else{
            setSearchPopup(false);
        }
        const searchMathces = playlists.filter(playlist => {
            return ((playlist.toLowerCase().replace(/\s+/g, ' ').trim().includes(event.target.value.toLowerCase().replace(/\s+/g, ' ').trim()) || playlist.toLowerCase().replace(/\s+/g, ' ').trim().includes(event.target.value.toLowerCase().replace(/\s+/g, ' ').trim()))); 
        });
        setSearchResults(searchMathces);
        setSearchedText(event.target.value);
    }
    
    useEffect(() => {
        if(deletionOccurence===true){
            localStorage.setItem("playlistsKey",JSON.stringify(playlists));
            setAllPlaylists(playlists);
            setDeletionOccurence(false);
        }

        else{
            if(playlists.length===0){
                if((JSON.parse(localStorage.getItem("playlistsKey")))===null){
                    localStorage.setItem("playlistsKey",JSON.stringify([]));
                }

                if(JSON.parse(localStorage.getItem("playlistsKey")).length>0){
                    setPlaylists(JSON.parse(localStorage.getItem("playlistsKey")));
                    //setAllPlaylists(playlists);
                }
            }

            if(playlists.length>0 && !(JSON.parse(localStorage.getItem("playlistsKey"))).includes(playlists[playlists.length-1])){
                localStorage.setItem("playlistsKey",JSON.stringify(JSON.parse(localStorage.getItem("playlistsKey")).concat(playlists[playlists.length-1])));
                setPlaylists(JSON.parse(localStorage.getItem("playlistsKey")));
                //setAllPlaylists(playlists);
            }
        }
    },[playlists]);
    //If you have a React element stored somewhere (like in a variable, state, or array), you need to use .props to access its data.
    return(
        <div className='bg-gray-800 min-h-screen mt-30 mb-16 pb-2'>
            <Top changeInSearch = {changeOnSearch} enteredText ={searchedText} setEnteredText={setSearchedText}/>
            <h1 className="text-white text-7xl pt-4 mb-10 ml-2">Playlists</h1>
            {
                searchPopup

                &&

                <button className="border-2 border-white p-2 rounded-md text-xl text-white bg-blue-900 hover:bg-blue-700 active:bg-blue-500 mb-8 ml-2" onClick={beginMakingNewPlaylist}>Create New Playlist</button>
            }
            {/*This is how you can link the rendering of a component to a condition so that it only renders when that condition is true.*/}
            {
                createPlaylistModalOpen
                
                &&
                
                createPortal(
                    <div className="top-0 fixed z-20 flex justify-center w-screen h-screen fixed bg-black/60">
                        <div className="w-150 h-66 bg-gray-800 border-4 border-white rounded-lg mt-14 px-4">
                            <h1 className="text-white my-2 text-5xl">Create A New Playlist</h1>
                            <input className="text-white text-3xl w-full mt-10 mr-10 pb-2 mb-10 border-b-2 border-b-white" type="text" id="new playlist name" placeholder="New Playlist..."/>
                            <div className="flex justify-end gap-x-4">
                                <button className="border-2 border-white p-2 rounded-md text-xl text-white bg-blue-900 hover:bg-blue-700 active:bg-blue-500 mb-1" onClick={createNewPlaylist}>Create</button>
                                <button className="border-2 border-white p-2 rounded-md text-xl text-white bg-red-700 hover:bg-red-500 active:bg-red-300 mb-1" onClick={() => setCreatePlaylistModalOpen(false)}>Cancel</button>
                            </div>
                        </div>
                    </div>,
                    document.body
                )
            }
            {
                searchPopup

                &&

                <div className="flex flex-col text-white">
                    {
                        playlists.map((playlist) =>{
                            return(
                                <div>
                                    <Playlist name = {playlist} deleteAPlaylist = {removeAPlaylist} playListPathSetter = {setPlaylistMusicPath} respectiveArtist = {respectiveArtist} setRespectiveArtist = {setRespectiveArtist} allPlaylists = {allPlaylists} setAllPlaylists = {setAllPlaylists} songToBeAdded = {songToBeAdded} setSongToBeAdded = {setSongToBeAdded}/>
                                </div>
                            );
                        })
                    }
                </div>
            }
            {
                !searchPopup

                &&

                <div className="flex flex-col text-white">
                    <h1 className="text-white text-3xl mb-4 ml-2">Search Results</h1>
                    {
                        searchResults.map((playlist) =>{
                            return(
                                <div>
                                    <Playlist name = {playlist} deleteAPlaylist = {removeAPlaylist} playListPathSetter = {setPlaylistMusicPath} respectiveArtist = {respectiveArtist} setRespectiveArtist = {setRespectiveArtist} allPlaylists = {allPlaylists} setAllPlaylists = {setAllPlaylists} songToBeAdded = {songToBeAdded} setSongToBeAdded = {setSongToBeAdded}/>
                                </div>
                            );
                        })
                    }
                </div>
            }
            <AudioPlayer path={playlistMusicPath}/>
        </div>
    );
}

export default PlaylistsPage;