import React from 'react';
import Image from '../../../components/AppImage';

const LoginBackground = () => {
  return (
    <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary to-secondary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 border-2 border-white rounded-full"></div>
        <div className="absolute top-32 right-20 w-16 h-16 border-2 border-white rounded-lg rotate-45"></div>
        <div className="absolute bottom-20 left-20 w-12 h-12 border-2 border-white rounded-full"></div>
        <div className="absolute bottom-40 right-10 w-24 h-24 border-2 border-white rounded-lg rotate-12"></div>
      </div>

      {/* Content */}
      <div className="flex flex-col justify-center items-center p-12 text-white relative z-10">
        <div className="max-w-md text-center">
          <h2 className="text-4xl font-heading font-bold mb-6">
            Connect. Learn. Grow.
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of educators, students, and parents in building a stronger educational community.
          </p>
          
          {/* Feature Highlights */}
          <div className="space-y-4 text-left">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold">Q</span>
              </div>
              <span className="text-lg">Ask questions and get expert answers</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold">S</span>
              </div>
              <span className="text-lg">Share knowledge and build reputation</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold">J</span>
              </div>
              <span className="text-lg">Discover job opportunities</span>
            </div>
          </div>
        </div>

        {/* Decorative Image */}
        <div className="absolute bottom-0 right-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop"
            alt="Students collaborating"
            className="w-64 h-48 object-cover rounded-tl-3xl"
          />
        </div>
      </div>
    </div>
  );
};

export default LoginBackground;