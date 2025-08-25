import React from 'react';
import NavBar from './NavBar';
import { useState } from 'react';

function About() {
  // const [showFull,setshowFull]  = useState(false)
  return (
     <div className="min-h-screen flex flex-col bg-gray-100">
      <NavBar />

      {/* About Us Heading */}
      <section className="pt-24 pb-12 px-6 md:px-16">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-12">
          About Us
        </h1>

        {/* Image + Description */}
        <div className="flex flex-col md:flex-row items-center gap-10 max-w-6xl mx-auto">
          {/* Image */}
          <div className="md:w-1/2">
            <img
              src="https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Our Restaurant"
              className="rounded-2xl shadow-lg w-full h-[350px] object-cover"
            />
          </div>

          {/* Description */}
          <div className="md:w-1/2 text-gray-700">
            <h3 className="text-2xl font-semibold mb-4">Welcome to Taste Haven</h3>
            <p className="mb-4">
              Taste Haven is more than just a restaurant — it’s a place where
              food meets passion. Since our founding, we’ve been serving
              handcrafted dishes prepared with love, using only the freshest
              ingredients.
            </p>
            <p>
              Our mission is to bring people together through food and create
              unforgettable dining experiences. From authentic flavors to cozy
              ambiance, every detail is designed to make your visit special.
            </p>
          </div>
        </div>
      </section>

      {/* People Reviews Section */}
      <section className="py-16 px-6 md:px-16 bg-gray-50">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-10">
          What People Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Review 1 */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <p className="text-gray-600 italic mb-4">
              "Absolutely loved the food! The flavors are authentic and the
              ambiance is cozy."
            </p>
            <h4 className="font-semibold text-gray-800">— Priya Sharma</h4>
          </div>

          {/* Review 2 */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <p className="text-gray-600 italic mb-4">
              "Best dining experience I’ve had in years. The staff is so
              friendly!"
            </p>
            <h4 className="font-semibold text-gray-800">— Rahul Mehta</h4>
          </div>

          {/* Review 3 */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <p className="text-gray-600 italic mb-4">
              "A must-visit place for foodies. Everything was perfect from
              starters to dessert!"
            </p>
            <h4 className="font-semibold text-gray-800">— Sneha Kapoor</h4>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;