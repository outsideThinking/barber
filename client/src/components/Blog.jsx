import { useState } from 'react';
import { blogPosts } from '../data/data';
import SectionHeading from './SectionHeading';

const Blog = () => {
  const [activePost, setActivePost] = useState(null);

  return (
    <section id="blog" className="section blog-section">
      <div className="container">
        <SectionHeading title="Grooming Journal" />
        <div className="card-grid blog-grid">
          {blogPosts.map((post) => (
            <article key={post.title} className="glass-card blog-card">
              <div className="blog-icon">
                <i className="fa-solid fa-newspaper" aria-hidden="true" />
              </div>
              <h3>{post.title}</h3>
              <span>{post.date}</span>
              <p>{post.excerpt}</p>
              <button onClick={() => setActivePost(post)}>Read More</button>
            </article>
          ))}
        </div>
      </div>

      {activePost && (
        <div className="modal-backdrop" role="presentation" onClick={() => setActivePost(null)}>
          <article className="modal-card text-modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setActivePost(null)} aria-label="Close article">
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>
            <p className="eyebrow">{activePost.date}</p>
            <h3>{activePost.title}</h3>
            <p>{activePost.excerpt}</p>
            <p>Ask your barber what matches your face shape, hair density, and daily styling routine. A polished cut should look sharp in the chair and stay practical during the week.</p>
          </article>
        </div>
      )}
    </section>
  );
};

export default Blog;
