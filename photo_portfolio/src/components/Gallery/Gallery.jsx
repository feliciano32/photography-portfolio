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
        let angle = 360/photos.length;
        let target = 0;
        let current = 0;
        let lastX = null;

        function spinOnWheel(event) {
            event.preventDefault();
            let X;
            let Y;
            let change;
            let up = true;
            let fac = .5;
            if(event.type === "wheel"){
                X = event.deltaX;
                Y = event.deltaY;
                change = (Math.abs(X) > Math.abs(Y) ? X : Y);
                fac=.1;
            }
            else if (event.type === "pointerdown"){
                event.currentTarget.setPointerCapture(event.pointerId);
                lastX = event.clientX;
                clearTimeout(snapTimer);
                return;
            }
            else if (event.type === "pointermove"){
                if(lastX === null) return;
                X = event.clientX;
                change = X - lastX;
                lastX = X;
                up = false;
            }
            else if (event.type === "pointerup" || event.type === "pointercancel"){
                lastX = null;
                change=0;
            }
            target+=change*fac;
            clearTimeout(snapTimer);
            if(up){
                snapTimer = setTimeout(() => {
                    target = Math.round(target / angle) * angle;
                }, 150);    // scroll the gallery sideways by the same amount
            }
        }

        let snapTimer;

        gallery.addEventListener("wheel", spinOnWheel, { passive: false });
        gallery.addEventListener("pointerdown", spinOnWheel, { passive: false });
        gallery.addEventListener("pointermove", spinOnWheel, { passive: false });
        gallery.addEventListener("pointerup", spinOnWheel, { passive: false });
        gallery.addEventListener("pointercancel", spinOnWheel, { passive: false });

        const animate = (time) => {
        current+=(target-current)*.1;
        track.style.setProperty('--spin', current + 'deg');
        requestRef.current = requestAnimationFrame(animate);
        };
        requestRef.current = requestAnimationFrame(animate);
        return () => {
                    clearTimeout(snapTimer);
                    gallery.removeEventListener("wheel", spinOnWheel);
                    gallery.removeEventListener("pointerdown", spinOnWheel);
                    gallery.removeEventListener("pointermove", spinOnWheel);
                    gallery.removeEventListener("pointerup", spinOnWheel);
                    gallery.removeEventListener("pointercancel", spinOnWheel);
                    cancelAnimationFrame(requestRef.current);
                    };
    }, [photos.length]);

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
                        draggable={false}
                    />
                ))}
            </div>
        </div>
    )
}