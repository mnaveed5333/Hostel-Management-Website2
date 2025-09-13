import React, { useState } from 'react';

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const categories = [
    { id: 'all', name: 'All' },
    { id: 'rooms', name: 'Rooms' },
    { id: 'common', name: 'Common Areas' },
    { id: 'facilities', name: 'Facilities' },
    { id: 'events', name: 'Events' }
  ];
  
  const images = [
    { id: 1, src: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', category: 'rooms', caption: 'Single Room' },
    { id: 2, src: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', category: 'rooms', caption: 'Double Room' },
    { id: 3, src: 'https://plus.unsplash.com/premium_photo-1684263443066-64aecfd26911?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cm9vbSUyMGltYWdlfGVufDB8fDB8fHww', category: 'rooms', caption: '4-Bed Dormitory' },
    { id: 4, src: 'https://images.unsplash.com/photo-1593696140826-c58b021acf8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', category: 'rooms', caption: '6-Bed Dormitory' },
    { id: 5, src: 'https://images.unsplash.com/photo-1654943975174-602791f69c09?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGx1Z2FnZSUyMHBpYyUyMGluJTIwcm9vbXxlbnwwfHwwfHx8MA%3D%3D', category: 'common', caption: 'Common Lounge' },
    { id: 6, src: 'https://images.unsplash.com/photo-1740759546556-ff8aaf35ecf9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZGlubmluZyUyMGFyZWF8ZW58MHx8MHx8fDA%3D', category: 'common', caption: 'Dining Area' },
    { id: 8, src: 'https://images.unsplash.com/photo-1462536943532-57a629f6cc60?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', category: 'facilities', caption: 'Study Room' },
    { id: 12, src: 'https://plus.unsplash.com/premium_photo-1727183904698-7a7963066170?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8a2l0Y2hlbiUyMHBpYyUyMGhvc3RlbHxlbnwwfHwwfHx8MA%3D%3D', category: 'common', caption: 'Kitchen' }
  ];
  
  const filteredImages = selectedCategory === 'all' 
    ? images 
    : images.filter(image => image.category === selectedCategory);

  return (
    <div className="container mx-auto px-4 py-12">
      
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-6 py-2 rounded-full ${
              selectedCategory === category.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredImages.map(image => (
          <div key={image.id} className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <img 
              src={image.src} 
              alt={image.caption} 
              className="w-full h-64 object-cover transition-transform hover:scale-105"
            />
            <div className="p-4">
              <p className="text-gray-700 font-medium">{image.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;