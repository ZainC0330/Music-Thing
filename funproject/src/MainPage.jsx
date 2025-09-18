import { use, useState } from 'react';
import AudioPlayer from './AudioPlayer';
import Top from './Top';
import './MainPage.css';
import Item from './Item';
import ItemList from './ItemList';
import { Music } from './Music';
import ArtistList from './ArtistList';
import { Artists } from './Artists';
import { createPortal } from 'react-dom';

function MainPage({respectiveArtist, setRespectiveArtist, allPlaylists, setAllPlaylists, songToBeAdded, setSongToBeAdded}) {

  const [musicPath, setMusicPath] = useState("");
  const [theMusic, setTheMusic] = useState(Music);
  const [artistTrackId, setArtistTrackId] = useState(1);
  const [searchedText, setSearchedText] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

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
      return (item.title.toLowerCase().replace(/\s+/g, ' ').trim().includes(event.target.value.toLowerCase().replace(/\s+/g, ' ').trim()) || item.artist.toLowerCase().replace(/\s+/g, ' ').trim().includes(event.target.value.toLowerCase().replace(/\s+/g, ' ').trim())); 
    });
    setTheMusic(searchMathces);
    setSearchedText(event.target.value);
  }
  //In here to get the right playlist for songToBeAdded set the songToBeAdded as the same value except the value for the playlist key is different and that will be selectedPlaylist.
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
  return (
    <div className='bg-gray-800 min-h-screen mt-30'>
      <Top changeInSearch = {changeOnSearch} enteredText ={searchedText} setEnteredText={setSearchedText}/>
      <h1 className="text-white text-2xl whitespace-nowrap my-2 ml-2">Artists</h1>
      <ArtistList artistIdTrackerNumber={artistTrackId} artistIdTrackerNumberSetter={setArtistTrackId} enteredSearch = {searchedText} respectiveArtist = {respectiveArtist} setRespectiveArtist = {setRespectiveArtist}/>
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
      <h1 className="text-white text-2xl whitespace-nowrap mt-4 ml-2">Music</h1>
      <ItemList music={theMusic} itemListPathChanger={setMusicPath} respectiveArtist = {respectiveArtist} setRespectiveArtist = {setRespectiveArtist} allPlaylists = {allPlaylists} setAllPlaylists = {setAllPlaylists} songToBeAdded = {songToBeAdded} setSongToBeAdded = {setSongToBeAdded} modalOpen={modalOpen} setModalOpen={setModalOpen} matchingPlaylist = {""} playlistBeingDeleted = {""} setPlaylistBeingDeleted = {""}/>
      <AudioPlayer path={musicPath}/>
    </div>
  )
}

export default MainPage;