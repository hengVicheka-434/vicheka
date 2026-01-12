import React from 'react';
import profile_picture from '../img/profile_picture.jpg';

const About = () => (
  <section id="about" className="py-24 bg-background px-4">
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-12">
        <img src={profile_picture} alt="Profile" className="size-auto md:w-[30rem] rounded-full object-cover " />
        <div>
          <h2 className="text-3xl font-heading font-bold mb-4 text-accent">About Me</h2>
          <p className="text-gray-600 leading-relaxed mb-4 font-body">
            I am a Computer Science student with a strong interest in web development and building practical, user-focused applications. I enjoy turning ideas into functional products and focus on writing clean, understandable code with thoughtful design. My goal is to create applications that are both efficient and intuitive to use.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4 font-body">
            I have experience working with frontend technologies such as HTML, CSS, JavaScript, React, and Tailwind CSS, along with backend fundamentals including PHP and database integration. Through academic and personal projects, I have built productivity tools, dashboards, and content-based websites while paying attention to responsiveness, accessibility, and overall user experience.
          </p>
          <p className="text-gray-600 leading-relaxed">
            I am a learning-driven individual who enjoys exploring new technologies and continuously improving my skills. I am especially interested in full-stack development and system-level understanding, and I aim to grow into a well-rounded software engineer capable of contributing to real-world projects.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default About;
