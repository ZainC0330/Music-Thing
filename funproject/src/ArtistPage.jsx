import Top from "./Top";
import { useEffect, useState } from "react";
import { Music } from "./Music";
import ItemList from "./ItemList";
import AudioPlayer from "./AudioPlayer";
import { Link } from "react-router-dom";
import { createPortal } from 'react-dom';

function ArtistPage({respectiveArtist, setRespectiveArtist, allPlaylists, setAllPlaylists, songToBeAdded, setSongToBeAdded}){

    const [artistMusicPath, setArtistMusicPath] = useState("");
    const [theArtistMusic, setTheArtistMusic] = useState(Music.filter(item => {
      return (item.artist===respectiveArtist.name);
    }));
    const [searchedArtistText, setSearchedArtistText] = useState("");
    const [modalOpen, setModalOpen] = useState(false);

    // if(respectiveArtist!==""){
    //   localStorage.setItem("respectiveArtistKey",JSON.stringify(respectiveArtist));
    // }

    // if((localStorage.getItem("respectiveArtistKey"))!==null){
    //   setRespectiveArtist(JSON.parse(localStorage.getItem("respectiveArtistKey")));
    // }

    /*useState(Music.filter(item => {
        return (item.artist===respectiveArtist.name);
    }));*/

    const modalList = () => {
        try{
        return JSON.parse(localStorage.getItem("playlistsKey")).map((playlist) => {
            return(
            <div className=''>
                <button className='w-full pl-2 text-left text-white text-2xl truncate max-w-full hover:bg-gray-800 active:bg-gray-700' onClick={() => addSongToPlaylistHandler(playlist)}>{playlist}</button>
            </div>
            )
        });
        }
        catch(error){}
    }

    function changeOnSearch(event){
        const searchMathces = Music.filter(item => {
            return (item.artist===respectiveArtist.name && (item.title.toLowerCase().replace(/\s+/g, ' ').trim().includes(event.target.value.toLowerCase().replace(/\s+/g, ' ').trim()) || item.artist.toLowerCase().replace(/\s+/g, ' ').trim().includes(event.target.value.toLowerCase().replace(/\s+/g, ' ').trim()))); 
        });
        setTheArtistMusic(searchMathces);
        setSearchedArtistText(event.target.value);
    }

    function addSongToPlaylistHandler(selectedPlaylist){
        setAllPlaylists((JSON.parse(localStorage.getItem("allPlaylistsKey"))));
        localStorage.setItem("songToBeAdded",JSON.stringify(
        {
            song:JSON.parse(localStorage.getItem("songToBeAdded")).song,
            playlist:selectedPlaylist 
        }
        ));
        if(!(JSON.stringify(JSON.parse(localStorage.getItem(selectedPlaylist+"Key"))).includes(JSON.stringify(JSON.parse(localStorage.getItem("songToBeAdded")).song)))){
          let adderArray = JSON.parse(localStorage.getItem(selectedPlaylist+"Key"));
          adderArray.push(JSON.parse(localStorage.getItem("songToBeAdded")).song);
          localStorage.setItem(selectedPlaylist+"Key",JSON.stringify(adderArray));
        }
        setModalOpen(false);
    }

    function exitModalHandler(){
        setModalOpen(false);
    }

    useEffect(() => {
        if(respectiveArtist && respectiveArtist!==""){
            localStorage.setItem("respectiveArtistKey", JSON.stringify(respectiveArtist));
        }
        
        else if(localStorage.getItem("respectiveArtistKey") !== null){
            setRespectiveArtist(JSON.parse(localStorage.getItem("respectiveArtistKey")));
        }
    }, [respectiveArtist, setRespectiveArtist]);

    useEffect(() => {
        if(respectiveArtist && respectiveArtist.name){
            setTheArtistMusic(Music.filter(item => {
                return (item.artist === respectiveArtist.name);
            }));
        }
    }, [respectiveArtist]);

    return (
        <div className='bg-gray-800 min-h-screen mt-30'>
            <div className=''>
                <Top changeInSearch = {changeOnSearch} enteredText ={searchedArtistText} setEnteredText={setSearchedArtistText}/>
                <div className="flex items-center gap-4 pt-4 pl-4">
                    <img className="w-50 rounded-full" src={respectiveArtist.picture} alt="" />
                    <h1 className=" flex text-white text-8xl truncate max-w-375 h-50 items-center">{respectiveArtist.name}</h1>
                </div>
                  {
                    modalOpen
                    
                    &&
            
                    createPortal(
                      <div className='top-0 fixed z-20 flex justify-center items-center w-screen h-screen fixed bg-black/60'>
                        <div className='w-100 h-75 bg-gray-800 border-4 border-white rounded-lg'>
                          <div className='flex items-center mx-2'>
                            <h1 className='text-white text-3xl mt-2 mb-2 flex-1'>Add to Playlist</h1>
                            <button className='rounded-full hover:brightness-75 active:brightness-50' onClick={exitModalHandler}>
                              <img className='w-10 h-10 flex-none' src="./public/x.png" alt="exit"/>
                            </button>
                          </div>
                          <div className='overflow-y-scroll h-56 border-3 border-white mx-2 bg-black rounded-md'>
                            {
                              modalList()
                            }
                          </div>
                        </div>
                      </div>,
                      document.body
                    )
                  }
                <ItemList music={theArtistMusic} itemListPathChanger={setArtistMusicPath} respectiveArtist = {respectiveArtist} setRespectiveArtist = {setRespectiveArtist} songToBeAdded = {songToBeAdded} setSongToBeAdded = {setSongToBeAdded} modalOpen={modalOpen} setModalOpen={setModalOpen} matchingPlaylist = {""} playlistBeingDeleted = {""} setPlaylistBeingDeleted = {""}/>
                <AudioPlayer path={artistMusicPath}/>
            </div>
        </div>
    );
}

export default ArtistPage;