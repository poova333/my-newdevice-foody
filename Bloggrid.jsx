import ImagePreview from "./ImagePreview";

function Bloggrid(){



return(

  <section class="blog-section">
    <div class="container">
      <h2 class="title">Latest Blog</h2>
      <p class="subtitle">Tempor ut dolore lorem kasd vero ipsum sit et amet est. Ipsum diam justo sed rebum vero dolor duo.</p>

      <div class="blog-grid">
        
        <div class="blog-card">
          <img src="https://source.unsplash.com/300x200/?farming" alt="Blog image"/>
          <h3>How to cultivate organic fruits and vegetables in own firm</h3>
          <div class="blog-meta">
            <span class="author">👤 Admin</span>
            <span class="date">📅 01 Jan, 2045</span>
          </div>
        </div>

        
        <div class="blog-card">
          <img src="https://source.unsplash.com/300x200/?carrots" alt="Blog image"/>
          <h3>How to cultivate organic fruits and vegetables in own firm</h3>
          <div class="blog-meta">
            <span class="author">👤 Admin</span>
            <span class="date">📅 01 Jan, 2045</span>
          </div>
        </div>

        <div class="blog-card">
          <img src="https://source.unsplash.com/300x200/?wheat" alt="Blog image"/>
          <h3>How to cultivate organic fruits and vegetables in own firm</h3>
          <div class="blog-meta">
            <span class="author">👤 Admin</span>
            <span class="date">📅 01 Jan, 2045</span>
          </div>
        </div>

    
      </div>

      <div class="load-more">
        <button>Load More</button>
      </div>
    </div>
    <ImagePreview/>
  </section>

)

}
export default Bloggrid;