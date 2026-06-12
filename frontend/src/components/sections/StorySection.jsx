import "./storySection.css";

export default function StorySection() {
  return (
    <section className="story-section">
      <div className="story-container">
        <span className="story-badge">Our story</span>
        <p className="story-quote">
          "We bake the kind of desserts we'd want to share with a friend over a slow coffee — generous, honest, and made with care."
        </p>
        <p className="story-author">— The Nova Sweets team</p>
      </div>
    </section>
  );
}