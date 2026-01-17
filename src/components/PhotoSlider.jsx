export default function PhotoSlider({ photos }) {
  return (
    <div className="overflow-x-auto flex space-x-4 py-4">
      {photos.map((src, i) => (
        <img
          key={i}
          src={src}
          className="w-64 h-64 object-cover rounded-xl shadow-lg"
        />
      ))}
    </div>
  );
}
