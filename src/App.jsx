import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import ConceptEssay from './pages/ConceptEssay';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogPost />} />
        <Route path="following-a-concept" element={<ConceptEssay />} />
        <Route path="following-a-concept/:slug" element={<ConceptEssay />} />
      </Route>
    </Routes>
  );
}
