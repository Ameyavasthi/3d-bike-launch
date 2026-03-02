import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '../components/Layout';
import HomePage from '../pages/HomePage';
import ExplorePage from '../pages/ExplorePage';
import CategoryPage from '../pages/CategoryPage';

const AppRouter: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="explore" element={<ExplorePage />} />
        <Route path="explore/:category" element={<CategoryPage />} />
      </Route>
    </Routes>
  );
};

export default AppRouter;
