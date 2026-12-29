import { useState } from 'react'
import Name from '../components/Name/Name'
import Sidebar from '../components/Sidebar/Sidebar'
import Gallery from '../components/Gallery/Gallery'
import emulation from '../photos/emulation'
import '../Page.css'

function Emulation() {
  const sidelinks = [
    { text: "home", link: ""},
    { text: "voyages", link: "voyages"},
    { text: "where we are", link: "where_we_are" },
    { text: "photo diaries", link: "photo_diaries" },
  ];

  return (
    <div id="home">
      <div id="content">
        <Sidebar sidelinks={sidelinks}></Sidebar>
        <Gallery photos={emulation}></Gallery>
      </div>
    </div>
  )
}

export default Emulation