import { useState } from 'react'
import Name from '../components/Name/Name'
import Sidebar from '../components/Sidebar/Sidebar'
import Gallery from '../components/Gallery/Gallery'
import whereWeAre from '../photos/whereWeAre'
import '../Page.css'

function Voyages() {
  const sidelinks = [
    { text: "emulation", link: "emulation"},
    { text: "voyages", link: "voyages"},
    { text: "home", link: "" },
    { text: "photo diaries", link: "photo_diaries" },
  ];

  return (
    <div id="home">
      <div id="content">
        <Sidebar sidelinks={sidelinks}></Sidebar>
        <Gallery photos={whereWeAre}></Gallery>
      </div>
    </div>
  )
}

export default Voyages