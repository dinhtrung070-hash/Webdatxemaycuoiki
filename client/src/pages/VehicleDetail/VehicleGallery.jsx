import { useState } from 'react'

export default function VehicleGallery({ vehicle }) {

    const [active, setActive] = useState(0)

    const photos = (vehicle.photos || [vehicle.image]).map((src, i) => ({
        src,
        label: 'Ảnh xe ' + (i + 1)
    }))

    return (
        <div className="vehicle-gallery">

            {/* Ảnh chính */}
            <img
                className="gallery-main"
                src={photos[active].src}
                alt={`${vehicle.name} · ${photos[active].label}`}
            />

            {/* Danh sách ảnh nhỏ */}
            <div className="gallery-thumbs">

                {photos.map((photo, index) => (

                    <button
                        key={index}
                        type="button"
                        aria-label={photo.label}
                        aria-pressed={active === index}
                        onClick={() => setActive(index)}
                    >
                        <img
                            src={photo.src}
                            alt=""
                        />
                    </button>

                ))}

            </div>

        </div>
    )
}