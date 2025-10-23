import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { AdminProvider, useAdmin } from '../../context/AdminContext';
import AdminLogin from './AdminLogin';
import AdminLayout from './AdminLayout';
import AdminDashboard from './AdminDashboard';
import ProductManagement from './ProductManagement';

const AdminContent: React.FC = () => {
  const { isAuthenticated } = useAdmin();
  const [currentPage, setCurrentPage] = useState('dashboard');

  if (!isAuthenticated) {
    return <AdminLogin />;
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'products':
        return <ProductManagement />;
      case 'orders':
        return <div className="text-center py-20">
          <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-4">
            Order Management
          </h2>
          <p className="text-gray-600">Order management will be available after Supabase integration.</p>
        </div>;
      case 'customers':
        return <div className="text-center py-20">
          <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-4">
            Customer Management
          </h2>
          <p className="text-gray-600">Customer management will be available after Supabase integration.</p>
        </div>;
      case 'settings':
        return <div className="text-center py-20">
          <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-4">
            Settings
          </h2>
          <p className="text-gray-600">Settings panel will be available after Supabase integration.</p>
        </div>;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <AdminLayout currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderCurrentPage()}
    </AdminLayout>
  );
};

const AdminApp: React.FC = () => {
  return (
    <AdminProvider>
      <AdminContent />
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />
    </AdminProvider>
  );
};

export default AdminApp;
