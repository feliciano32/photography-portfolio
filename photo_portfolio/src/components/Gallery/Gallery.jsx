import { useRef, useEffect } from 'react'
import './Gallery.css'

export default function Gallery({ photos }) {
    const windowRef = useRef(null);
    const trackRef = useRef(null);
    const requestRef = useRef();

    const ratios = photos
        .map(photo => photo.width / photo.height);
    const maxRatio = ratios.length > 0 ? Math.max(...ratios) : null;

    useEffect(() => {
        const gallery = windowRef.current;
        const track = trackRef.current;
        let angle = photos.length;
        let target = 0;
        let current = 0;

        function spinOnWheel(event) {
            event.preventDefault();
            target+=(Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY) * .1;
            clearTimeout(snapTimer);
            snapTimer = setTimeout(() => {
                target = Math.round(target / angle) * angle;
            }, 150);    // scroll the gallery sideways by the same amount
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
        gallery.addEventListener("wheel", spinOnWheel, { passive: false });

        const animate = (time) => {
        current+=(target-current)*.1;
        track.style.setProperty('--spin', current + 'deg');
        requestRef.current = requestAnimationFrame(animate);
        };
        requestRef.current = requestAnimationFrame(animate);
        return () => {
                    clearTimeout(snapTimer);
                    gallery.removeEventListener("wheel", spinOnWheel);
                    gallery.removeEventListener("wheel", snapping);
                    cancelAnimationFrame(requestRef.current);
                    };
    }, []);

    return (
        <div className="gallery-window gallery-is-not-scrolling" ref={windowRef}>
            <div className="gallery-track" style={{ '--count': photos.length, '--max-ratio': maxRatio }} ref={trackRef}>
                {photos.map((photo, index) => (
                    <img
                        key={photo.src}
                        src={photo.src}
                        width={photo.width}
                        height={photo.height}
                        alt={photo.alt}
                        loading={index > 1 ? "lazy" : "eager"}
                        style={{ '--i': index, '--ratio': photo.width / photo.height}}
                    />
                ))}
            </div>
        </div>
    )
}