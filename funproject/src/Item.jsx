import './Item.css';
import AudioPlayer from './AudioPlayer';
import { use, useState } from 'react';
import { Link } from 'react-router-dom';
import { Artists } from './Artists';
import Playlist from './Playlist';
import PlaylistsPage from './PlaylistsPage';
import { useContext } from 'react';
import { allPlaylistsContext } from './App.jsx';//Have the .jsx after the file name to properly import the context.
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const Item = ({title,artist,art,music,itemPathChanger, respectiveArtist, setRespectiveArtist, allPlaylists, setAllPlaylists, songToBeAdded, setSongToBeAdded, modalOpen, setModalOpen, matchingPlaylist, playlistBeingDeleted, setPlaylistBeingDeleted}) =>{

    const location = useLocation();
    const currentPagePath = location.pathname;
    let matchingArtist = "";

    for (let i=0;i<Artists.length;i++){
        if(Artists[i].name===artist){
            matchingArtist = Artists[i];
        }
    }

    function clickHandler(){//You should have a seperate handler function to deal with the onClick.
        itemPathChanger(music);
    }

    function changeToArtistPageHandler(){
        setRespectiveArtist(matchingArtist);
    }

    function addButtonHandler(){
        setModalOpen(true);
        setSongToBeAdded(
            {
                title:title,
                artist:artist,
                art:art,
                music:music
            }
        );
        localStorage.setItem("songToBeAdded",JSON.stringify(
            {
                song:{
                    title:title,
                    artist:artist,
                    art:art,
                    music:music
                },
                playlist:"" 
            }
        ));
    }

    function deleteSongHandler(){
        localStorage.setItem(matchingPlaylist+"Key",JSON.stringify((JSON.parse(localStorage.getItem(matchingPlaylist+"Key"))).filter(song => {
            return song.title!==title;
        })));
        setPlaylistBeingDeleted(!playlistBeingDeleted);
    }

    return(
        <div className="inline-block border-4 border-gray-700 max-w-50 max-h-76 text-center text-white bg-black m-4 p-2 rounded-lg hover:border-white hover:scale-105">
            <img className='rounded-sm w-44 h-44' src={art} alt="cover art" />
            <div className='flex-col items-center'>
                <div className=''>
                    <h1 className='text-left truncate max-w-44'>{title}</h1>{/*If you want to cut off text, set a max width and truncate/cut off the overflow.*/}
                    <div className='flex justify-start'>
                        <Link to="/ArtistPage" className='truncate max-w-44 justify-start hover:underline' onClick={changeToArtistPageHandler}>
                        {artist}
                        </Link>
                    </div>
                </div>
                <div className='flex justify-end gap-2'>
                    {
                        (currentPagePath==="/Playlists")

                        &&

                        <button className='w-12 h-12 mt-2' onClick={deleteSongHandler}> 
                            <img className='bg-white rounded-full p-1 hover:brightness-75 active:brightness-50' src="./public/delete2.png" alt="" />
                        </button>
                    }
                    {
                        !(currentPagePath==="/Playlists")

                        &&

                        <button className='w-12 h-12 mt-2' onClick={addButtonHandler}>
                            <img className='bg-black rounded-full hover:brightness-75 active:brightness-50' src="./public/add.png" alt="add to playlist"/>
                        </button>
                    }
                    <button className='w-12 h-12 mt-2' onClick={clickHandler}> 
                        <img className='bg-black rounded-full hover:brightness-75 active:brightness-50' src="./public/play.png" alt="" />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Item;