import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import { useState } from 'react';
import AudioPlayer from './AudioPlayer';
import Top from './Top';
import './App.css';
import Item from './Item';
import ItemList from './ItemList';
import { Music } from './Music';
import MainPage from './MainPage';
import PlaylistsPage from './PlaylistsPage';
import ArtistPage from './ArtistPage';
import { createContext } from 'react';

export const allPlaylistsContext = createContext();

function App() {

  const [respectiveArtist, setRespectiveArtist] = useState("");
  const [allPlaylists, setAllPlaylists] = useState({});
  const [songToBeAdded, setSongToBeAdded] = useState({});
  /*You can only pass 1 thing/value with the context provider. If you want to pass multiple thing pass in an object with multiple values in it.*/

  return (
    <div>
      <Router>
        <Routes>
          <Route exact path="/" element={<MainPage heading = {"Home"} respectiveArtist = {respectiveArtist} setRespectiveArtist = {setRespectiveArtist} allPlaylists = {allPlaylists} setAllPlaylists = {setAllPlaylists} songToBeAdded = {songToBeAdded} setSongToBeAdded = {setSongToBeAdded}/>}/>
          <Route exact path="/Playlists" element={<PlaylistsPage heading = {"Playlists"} respectiveArtist = {respectiveArtist} setRespectiveArtist = {setRespectiveArtist} allPlaylists = {allPlaylists} setAllPlaylists = {setAllPlaylists} songToBeAdded = {songToBeAdded} setSongToBeAdded = {setSongToBeAdded}/>}/>            
          <Route exact path="/ArtistPage" element={<ArtistPage heading = {"Artist Page"} respectiveArtist = {respectiveArtist} setRespectiveArtist = {setRespectiveArtist} allPlaylists = {allPlaylists} setAllPlaylists = {setAllPlaylists} songToBeAdded = {songToBeAdded} setSongToBeAdded = {setSongToBeAdded}/>}/>
        </Routes>
      </Router>
    </div>
  )
}

export default App;