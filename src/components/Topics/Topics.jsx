import "./Topics.css";
import {
  Brain,
  HeartHandshake,
  MessageCircle,
  Sprout,
  Target,
  Users,
} from "lucide-react";

function Topics() {
  const topics = [
    {
      icon: <Brain size={35} />,
      title: "Psychology",
      text: "Understand why people think, react and behave the way they do.",
    },
    {
      icon: <HeartHandshake size={35} />,
      title: "Relationships",
      text: "Healthy relationships begin with healthy understanding.",
    },
    {
      icon: <MessageCircle size={35} />,
      title: "Communication",
      text: "Learn how to express yourself and understand others.",
    },
    {
      icon: <Sprout size={35} />,
      title: "Personal Growth",
      text: "Become a healthier and more confident version of yourself.",
    },
    {
      icon: <Target size={35} />,
      title: "Mindset",
      text: "Develop habits and perspectives that improve your life.",
    },
    {
      icon: <Users size={35} />,
      title: "Human Behaviour",
      text: "Recognize patterns, intentions and emotional intelligence.",
    },
  ];

  return (
    <section className="topics" id="topics">

      <h2>What We Talk About</h2>

      <p>
        Practical conversations that help you understand yourself
        and the people around you.
      </p>

      <div className="topics-grid">

        {topics.map((item, index) => (
          <div className="topic-card" key={index}>
            <div className="icon">{item.icon}</div>

            <h3>{item.title}</h3>

            <p>{item.text}</p>
          </div>
        ))}

      </div>

    </section>
  );
}

export default Topics;