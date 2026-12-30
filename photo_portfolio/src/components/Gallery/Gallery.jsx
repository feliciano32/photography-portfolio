import { useRef, useEffect } from 'react'
import './Gallery.css'

export default function Gallery({ photos }) {
    const windowRef = useRef(null);

    useEffect(() => {
        const gallery = windowRef.current;

        function scrollSidewaysInstead(event) {
            const movingVertically = Math.abs(event.deltaY) > Math.abs(event.deltaX);
            if (!movingVertically) return;

            event.preventDefault();
            gallery.scrollLeft += event.deltaY;    // scroll the gallery sideways by the same amount
        }

        let snapTimer;

        function snapping() {
            clearTimeout(snapTimer); 
            snapTimer = setTimeout(() => {
                gallery.classList.remove('gallery-is-scrolling');
                gallery.classList.add('gallery-is-not-scrolling');
            }, 150);
            gallery.classList.remove('gallery-is-not-scrolling');
            gallery.classList.add('gallery-is-scrolling');
        }

        gallery.addEventListener("wheel", snapping);
        gallery.addEventListener("wheel", scrollSidewaysInstead, { passive: false });

        return () => {
                    clearTimeout(snapTimer);
                    gallery.removeEventListener("wheel", scrollSidewaysInstead);
                    gallery.removeEventListener("wheel", snapping);
                    };
    }, []);

    return (
        <div className="gallery-window gallery-is-not-scrolling" ref={windowRef}>
            <div className="gallery-track">
                {photos.map((photo, index) => (
                    <img
                        key={photo.src}
                        src={photo.src}
                        width={photo.width}
                        height={photo.height}
                        alt={photo.alt}
                        loading={index > 1 ? "lazy" : "eager"}
                    />
                ))}
            </div>
        </div>
    )
}