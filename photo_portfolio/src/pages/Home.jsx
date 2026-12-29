import { useState } from 'react'
import Name from '../components/Name/Name'
import Sidebar from '../components/Sidebar/Sidebar'
import Gallery from '../components/Gallery/Gallery'
import photos from '../photos/photos'
import '../Page.css'

function Home() {
  const sidelinks = [
    { text: "emulation", link: "emulation"},
    { text: "voyages", link: "voyages"},
    { text: "where we are", link: "where_we_are" },
    { text: "photo diaries", link: "photo_diaries" },
  ];

  return (
    <div id="home">
      <Name></Name>
      <div id="content">
        <Sidebar sidelinks={sidelinks}></Sidebar>
        <Gallery photos={photos}></Gallery>
      </div>
    </div>
  )
}

export default Home