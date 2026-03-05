import React, { useState } from 'react';
import '../styles/FAQ.css';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      id: 1,
      question: "How does the personality test work?",
      answer: "Our test uses an adaptive MBTI-based algorithm, designed to deliver accurate results through a streamlined question flow. It typically takes 15–20 minutes to complete and does not require any signup, keeping the process fast and hassle-free."
    },
    {
      id: 2,
      question: "Do I need to create an account to take the tests?",
      answer: "While you can take the initial assessments without signing up, creating an account allows you to save your results, track your progress over time, and access personalized career recommendations. Sign up is completely free!"
    },
    {
      id: 3,
      question: "How accurate are these assessments?",
      answer: "All our assessments are based on scientifically validated frameworks like MBTI, Gardner's Multiple Intelligences, and Kolb's Learning Styles. Our tests are designed with high reliability and validity standards. However, like all self-assessments, they reflect your current state and should be considered along with other factors in your career decision-making."
    },
    {
      id: 4,
      question: "Can I retake the tests?",
      answer: "Yes! You can retake any assessment at any time. We recommend retaking them after a few months if you've gone through significant changes or want to track your personal growth. You'll be able to compare your results over time if you have an account."
    },
    {
      id: 5,
      question: "What if my results don't match my career interests?",
      answer: "Our assessments provide insights into your personality, learning style, and multiple intelligences. While these are important factors, career choice also depends on your interests, values, experience, and market opportunities. We recommend viewing these results as one piece of the puzzle and perhaps consulting with a career counselor for personalized guidance."
    },
    {
      id: 6,
      question: "Is my data safe and private?",
      answer: "Your privacy is our top priority. All data is encrypted and stored securely. We never share your personal information with third parties without your consent. You can review our detailed Privacy Policy for complete information about data handling and your rights."
    },
    {
      id: 7,
      question: "Can I export or save my results?",
      answer: "Yes! If you have an account, you can view and export your results as a PDF. This makes it easy to share your results with career counselors, mentors, or keep them for your own records."
    },
    {
      id: 8,
      question: "What is the Multiple Intelligence test?",
      answer: "Based on Howard Gardner's theory, this assessment identifies your strengths across 8 different types of intelligence: linguistic, logical-mathematical, spatial, bodily-kinesthetic, musical, interpersonal, intrapersonal, and naturalistic. Understanding your intelligence profile can help you leverage your unique strengths."
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-container">
      <div className="faq-header">
        <h1>Frequently Asked Questions</h1>
        <p>Find answers to common questions about our assessments and services</p>
      </div>

      <div className="faq-content">
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div
              key={faq.id}
              className={`faq-item ${activeIndex === index ? 'active' : ''}`}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>
                <span className="faq-icon">{activeIndex === index ? '−' : '+'}</span>
              </button>
              <div className="faq-answer-wrapper">
                <div className="faq-answer">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Still Have Questions Section */}
        <div className="faq-cta">
          <div className="cta-card">
            <h3>Still have questions?</h3>
            <p>Can't find the answer you're looking for? Our support team is here to help.</p>
            <a href="mailto:support@careerapp.com" className="btn-primary">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
