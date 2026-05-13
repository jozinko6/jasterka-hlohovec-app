import Image from "next/image";

const images = [
  { src: "/images/restaurant/hero-restaurant.jpg", alt: "Jedlo a reštaurácia Jašterka", title: "Reštaurácia" },
  { src: "/images/pizza/pizza-jasterka.jpg", alt: "Pizza Jašterka", title: "Pizza" },
  { src: "/images/restaurant/terrace.jpg", alt: "Letná terasa Jašterka", title: "Terasa" },
  { src: "/images/restaurant/interior.jpg", alt: "Interiér reštaurácie", title: "Interiér" },
  { src: "/images/restaurant/celebration-room.jpg", alt: "Veľká sála na oslavy", title: "Oslavy" },
  { src: "/images/restaurant/food-speciality.jpg", alt: "Špecialita podniku", title: "Jedlá" },
];

export function GalleryGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image) => (
        <figure key={image.src} className="overflow-hidden rounded-2xl border bg-white shadow-sm">
          <div className="relative aspect-[4/3] bg-cream-100">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 33vw, 100vw"
            />
          </div>
          <figcaption className="p-3 text-sm font-medium text-olive-950">{image.title}</figcaption>
        </figure>
      ))}
    </div>
  );
}
