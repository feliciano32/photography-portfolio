import { useState } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import './Sidebar.css'
import { Link } from "react-router"

export default function Sidebar( { sidelinks } ) {
  const [visible, setVisible] = useState(false);
  const isPhone = useMediaQuery('(max-width: 768px)')

  return (
    <aside className={`sidebar ${isPhone ? 'phone-size' : 'not-phone-size'}`}>
      <nav className="nav-links">
          {sidelinks.map((sidelink) => (
            <Link
            key={sidelink.text}
            to={`/${sidelink.link}`}
            className={`nav-link`}
            >{sidelink.text}</Link>
          ))}
      </nav>
      <div className="contact-div">
        <a className={`email nav-link ${visible ? '' : 'invisible'}`}>yesgue77@gmail.com</a>
        <a className={`nav-link contact-button`} onClick={() => setVisible(prev => !prev)}>contact</a>
      </div>
    </aside>
  )
}