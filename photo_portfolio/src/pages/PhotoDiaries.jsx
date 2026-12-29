import { useState } from 'react'
import Name from '../components/Name/Name'
import Sidebar from '../components/Sidebar/Sidebar'
import Gallery from '../components/Gallery/Gallery'
import photoDiaries from '../photos/photoDiaries'
import '../Page.css'

function PhotoDiaries() {
  const sidelinks = [
    { text: "emulation", link: "emulation"},
    { text: "voyages", link: "voyages"},
    { text: "where we are", link: "where_we_are" },
    { text: "home", link: "" },
  ];

  return (
    <div id="home">
      <div id="content">
        <Sidebar sidelinks={sidelinks}></Sidebar>
        <Gallery photos={photoDiaries}></Gallery>
      </div>
    </div>
  )
}

export default PhotoDiaries