import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center flex flex-col gap-8">
        <div>
          <h1 className="text-4xl font-bold mb-4">404</h1>
          <p className="text-xl text-gray-600 mb-4">
            Nous n'avons pas trouvé la page que vous cherchez
          </p>
        </div>
        <a
          href="/"
          className="bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity w-max mx-auto"
        >
          Revenir à l'accueil
        </a>
      </div>
    </div>
  );
};

export default NotFound;
