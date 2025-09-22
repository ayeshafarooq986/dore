import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to Pizza Heaven</h1>
      <p className="mb-6">
        Delicious pizzas made fresh, with the finest ingredients and mouth-watering flavors.
      </p>

      {/* Home Pic */}
      <img
        src="/home.jpeg"
        alt="Pizza"
        className="mx-auto w-64 h-40 rounded-lg shadow-md object-cover"
      />
    </div>
  );
};

export default HomePage;
