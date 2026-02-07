export default function Features() {
  const features = [
    {
      title: 'Enable Seamless Two-Way Communication',
      description: 'Developed a platform that allows speech, text, and sign-based interactions between differently-abled and normal individuals. This ensures effortless, natural communication for everyone, promoting inclusivity in daily life.',
      type: 'light'
    },
    {
      title: 'Support Multiple Modalities for Input and Output',
      description: 'Integrated voice, text, and sign gestures as inputs, and provide outputs as voice, text, or animated sign language. By supporting diverse communication modes, the system adapts to individual needs and enhances accessibility.',
      type: 'peach'
    },
    {
      title: 'Ensure Multilingual Accessibility',
      description: 'Incorporate multilingual NLP and translation models for real-time communication across languages. This breaks language barriers, enabling users from different linguistic backgrounds to interact naturally.',
      type: 'peach'
    },
    {
      title: 'Empower Independence through AI',
      description: 'Leverage AI, computer vision, and deep learning to recognize gestures and translate inputs accurately in real time. This empowers differently-abled individuals to communicate independently, reducing reliance on interpreters or assistive help.',
      type: 'light'
    }
  ];

  return (
    <section className="features">
      <div className="container">
        <div className="features-grid">
          {features.map((feature, idx) => (
            <div key={idx} className={`feature-card feature-${feature.type}`}>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
