import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export default function AdminGalleryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Galéria</h1>
        <p className="text-muted-foreground">Pripravené kategórie: jedlá, pizza, interiér, terasa, oslavy, exteriér. Upload do databázy je pripravený cez model GalleryImage.</p>
      </div>
      <GalleryGrid />
    </div>
  );
}
