import { useParams, Navigate } from 'react-router'
import { useMediaQuery } from '../hooks/useMediaQuery'
import Sidebar from '../components/Sidebar/Sidebar'
import Gallery from '../components/Gallery/Gallery'

import whereWeAre from '../photos/whereWeAre'
import voyages from '../photos/voyages'
import photoDiaries from '../photos/photoDiaries'
import emulation from '../photos/emulation'

import '../Page.css'

function ProjectPage() {
    const params = useParams();
    const isPhone = useMediaQuery('(max-width: 768px)')

    const sidelinks = [
        { text: "home", link: ""},
        { text: "emulation", link: "emulation"},
        { text: "voyages", link: "voyages"},
        { text: "where we are", link: "where_we_are" },
        { text: "photo diaries", link: "photo_diaries" },
    ];

    const finalSidelinks = sidelinks.filter(item => item.link !== `${params.project}`);

    const projects = {
        emulation:  { title: "emulation",    photos: emulation },
        voyages:    { title: "voyages",      photos: voyages },
        where_we_are: { title: "where_we_are",    photos: whereWeAre },
        photo_diaries:   { title: "photo_diaries",      photos: photoDiaries },
    };

    const project = projects[params.project];
    console.log(project);

    if (project === undefined){
        return (
            <Navigate to="/" replace />
        )
    }

    return (
    <div id="home" className="project-page">
        <Sidebar sidelinks={finalSidelinks}></Sidebar>
        <Gallery photos={project.photos}></Gallery>
    </div>
    )
}

export default ProjectPage