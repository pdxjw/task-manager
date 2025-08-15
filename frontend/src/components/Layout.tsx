import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-secondary-50">
      <nav className="bg-white shadow-sm border-b border-secondary-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link to="/" className="text-xl font-bold text-primary-600">
                TaskManager
              </Link>
              
              <div className="flex space-x-4">
                <Link
                  to="/"
                  className={`px-3 py-2 text-sm font-medium rounded-md ${
                    isActive('/') 
                      ? 'text-primary-600 bg-primary-50' 
                      : 'text-secondary-700 hover:text-primary-600'
                  }`}
                >
                  Dashboard
                </Link>
                <Link
                  to="/tasks"
                  className={`px-3 py-2 text-sm font-medium rounded-md ${
                    isActive('/tasks') 
                      ? 'text-primary-600 bg-primary-50' 
                      : 'text-secondary-700 hover:text-primary-600'
                  }`}
                >
                  Tasks
                </Link>
                <Link
                  to="/teams"
                  className={`px-3 py-2 text-sm font-medium rounded-md ${
                    isActive('/teams') 
                      ? 'text-primary-600 bg-primary-50' 
                      : 'text-secondary-700 hover:text-primary-600'
                  }`}
                >
                  Teams
                </Link>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-secondary-700">
                Welcome, {user?.firstName || user?.username}
              </span>
              <button
                onClick={logout}
                className="text-sm text-secondary-500 hover:text-secondary-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;