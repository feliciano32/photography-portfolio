import { useState } from 'react'
import Name from '../components/Name/Name'
import Sidebar from '../components/Sidebar/Sidebar'
import Gallery from '../components/Gallery/Gallery'
import voyages from '../photos/voyages'
import '../Page.css'

function PortraitOfASpace() {
  const sidelinks = [
    { text: "emulation", link: "emulation"},
    { text: "home", link: ""},
    { text: "where we are", link: "where_we_are" },
    { text: "photo diaries", link: "photo_diaries" },
  ];

  return (
    <div id="home">
      <div id="content">
        <Sidebar sidelinks={sidelinks}></Sidebar>
        <Gallery photos={voyages}></Gallery>
      </div>
    </div>
  )
}

export default PortraitOfASpace