import React, { useState } from 'react';
import './Help.css';

function Help() {
  const [expandedId, setExpandedId] = useState(null);

  const faqs = [
    {
      id: 1,
      question: "How do I place an order?",
      answer: "Browse through our restaurants, select one, add items to your cart, and proceed to checkout. You can track your order in real-time after placing it."
    },
    {
      id: 2,
      question: "What are the delivery charges?",
      answer: "Delivery charges are typically ₹40 per order. Free delivery may be available for orders above a certain amount or during promotional periods."
    },
    {
      id: 3,
      question: "Can I cancel my order?",
      answer: "You can cancel your order within 2 minutes of placing it. After that, the order will be assigned to a delivery partner and cannot be cancelled."
    },
    {
      id: 4,
      question: "How long does delivery take?",
      answer: "Delivery typically takes 30-45 minutes depending on the restaurant location and traffic conditions. You can track your order in real-time."
    },
    {
      id: 5,
      question: "What payment methods do you accept?",
      answer: "We accept credit cards, debit cards, digital wallets, net banking, and cash on delivery (where available)."
    },
    {
      id: 6,
      question: "How do I save my favorite restaurants?",
      answer: "Click the heart icon on any restaurant to add it to your favorites. You can access your favorite restaurants from your profile page."
    },
    {
      id: 7,
      question: "Can I modify my order after placing it?",
      answer: "You can modify your order within 2 minutes of placing it by contacting our customer support. After that, the order cannot be modified."
    },
    {
      id: 8,
      question: "What if my food is not fresh or as described?",
      answer: "If you receive incorrect or unsatisfactory food, please contact our support team immediately. We offer refunds or replacements in such cases."
    },
    {
      id: 9,
      question: "How do I become a restaurant partner?",
      answer: "To partner with us, visit the 'Partner with us' section and fill out the registration form. Our team will review your application and contact you within 2-3 business days."
    },
    {
      id: 10,
      question: "What are the mandatory documents needed to list my restaurant?",
      answer: "You'll need: FSSAI License, GST Registration, Restaurant License, Menu with prices, Bank Account details, and PAN card for the owner."
    }
  ];

  const toggleFaq = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="help-container">
      <div className="help-header">
        <h1>Help & Support</h1>
        <p>Let's take a step ahead and help you better.</p>
      </div>

      <div className="faq-container">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((faq) => (
            <div key={faq.id} className="faq-item">
              <button
                className={`faq-question ${expandedId === faq.id ? 'active' : ''}`}
                onClick={() => toggleFaq(faq.id)}
              >
                <span>{faq.question}</span>
                <span className="faq-icon">
                  {expandedId === faq.id ? '−' : '+'}
                </span>
              </button>
              {expandedId === faq.id && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="support-section">
        <h2>Still need help?</h2>
        <div className="support-options">
          <div className="support-card">
            <h3>📞 Call Us</h3>
            <p>Available 24/7</p>
            <p className="contact-info">+91-1800-XXX-XXXX</p>
          </div>
          <div className="support-card">
            <h3>💬 Live Chat</h3>
            <p>Chat with our support team</p>
            <button className="chat-btn">Start Chat</button>
          </div>
          <div className="support-card">
            <h3>📧 Email Us</h3>
            <p>Get response within 24 hours</p>
            <p className="contact-info">support@food.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Help;
