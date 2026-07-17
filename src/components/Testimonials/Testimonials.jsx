import "./Testimonials.css";
import {
  Brain,
  MessageSquare,
  HeartHandshake,
  ShieldCheck,
  Lightbulb,
  Users,
} from "lucide-react";

function Testimonials() {
  const lessons = [
    {
      icon: <Brain size={34} />,
      title: "Understand Human Behaviour",
      text: "Learn why people think, feel and behave the way they do.",
    },
    {
      icon: <MessageSquare size={34} />,
      title: "Communicate Better",
      text: "Express yourself clearly and handle difficult conversations with confidence.",
    },
    {
      icon: <HeartHandshake size={34} />,
      title: "Healthy Relationships",
      text: "Build stronger relationships based on trust, respect and understanding.",
    },
    {
      icon: <ShieldCheck size={34} />,
      title: "Set Healthy Boundaries",
      text: "Protect your emotional wellbeing without feeling guilty.",
    },
    {
      icon: <Lightbulb size={34} />,
      title: "Think Clearly",
      text: "Develop critical thinking instead of reacting emotionally.",
    },
    {
      icon: <Users size={34} />,
      title: "Understand Yourself",
      text: "Gain self-awareness and become more emotionally intelligent.",
    },
  ];

  return (
    <section className="learning">

      <div className="section-heading">
        <span>WHY PEOPLE FOLLOW</span>

        <h2>What You'll Learn</h2>

        <p>
          Every lesson is designed to help you become a better communicator,
          build healthier relationships and understand people more deeply.
        </p>
      </div>

      <div className="learning-grid">
        {lessons.map((lesson, index) => (
          <div className="learning-card" key={index}>
            <div className="learning-icon">{lesson.icon}</div>

            <h3>{lesson.title}</h3>

            <p>{lesson.text}</p>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Testimonials;