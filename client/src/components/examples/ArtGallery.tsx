import ArtGallery from '../ArtGallery';

export default function ArtGalleryExample() {
  const mockImages = [
    'https://via.placeholder.com/400x400/ff00ff/ffffff?text=Art+1',
    'https://via.placeholder.com/400x400/00ffff/000000?text=Art+2',
    'https://via.placeholder.com/400x400/ffff00/000000?text=Art+3',
    'https://via.placeholder.com/400x400/ff0080/ffffff?text=Art+4',
    'https://via.placeholder.com/400x400/8000ff/ffffff?text=Art+5',
    'https://via.placeholder.com/400x400/00ff80/000000?text=Art+6',
  ];

  return <ArtGallery images={mockImages} />;
}
