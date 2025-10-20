import { useEffect } from 'react';

const Matrix = () => {
  useEffect(() => {
    window.location.href = 'https://instagram.com/y_amanjeet__';
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#7d0d35]">
      <div className="text-center text-white">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-white mx-auto mb-4"></div>
        <p className="text-xl">Redirecting to Matrix...</p>
      </div>
    </div>
  );
};

export default Matrix;