
const galleryItems = [
  {
    id: 1,
    src: 'images/Riya.jpg',
    caption: 'My hotttieeee 😘',
  },
  {
    id: 2,
    src: 'images/Riyaa.jpg',
    caption: 'Meriiii baddieeee 😍 (SummerTime Sadness)',
  },
  {
    id: 3,
    src: 'images/cutieRiya.jpeg',
    caption: 'Cutie patootie 💖',
  },
  {
    id: 4,
    src: 'images/ai_riya.png',
    caption: 'Trend Winner 👑',
  },
  {
    id: 5,
    src: 'images/lilRiya.jpg',
    caption: 'My bcchaa( Cutest pic ever) ❤️',
  },
  {
    id: 6,
    src: 'images/withMe.jpeg',
    caption: 'Our best Pic??? 💕',
  },
];

const Gallery = () => {
  return (
    <section className="gallery-section">
      <h2 className="gallery-title">My KuchuPuchuuuuu </h2>
      <div className="gallery-grid">
        {galleryItems.map((item, index) => (
          <div 
            className="gallery-item" 
            key={item.id}
            // This style tag creates the cool staggered animation effect
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <img src={item.src} alt={item.caption} />
            <p className="caption">{item.caption}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;