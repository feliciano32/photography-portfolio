import { useState } from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery'
import Name from '../components/Name/Name'
import Sidebar from '../components/Sidebar/Sidebar'
import Gallery from '../components/Gallery/Gallery'
import photos from '../photos/photos'
import '../Page.css'

function Home() {
  const isPhone = useMediaQuery('(max-width: 768px)')

  const sidelinks = [
    { text: "emulation", link: "emulation"},
    { text: "voyages", link: "voyages"},
    { text: "where we are", link: "where_we_are" },
    { text: "photo diaries", link: "photo_diaries" },
  ];

  return (
    <div id="home">
        <Name></Name>
        <Sidebar sidelinks={sidelinks}></Sidebar>
        <Gallery photos={photos}></Gallery>
    </div>
  )
}

export default Home