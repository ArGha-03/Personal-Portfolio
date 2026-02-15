import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const sketchaRef = useRef(null);
  const mindRef = useRef(null);
  const chatRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    const cards = [sketchaRef.current, mindRef.current, chatRef.current];

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  return (
    <div id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          <div ref={sketchaRef} className="first-project-wrapper">
            <a className="image-wrapper " href="https://github.com/ArGha-03/Mindrelic" target="_blank" rel="noopener noreferrer">
              <img src="/images/project1.png" alt="Knowledge & Productivity Platform" />
            </a>
            <div className="text-content">
              <h2>
                Built a full stack productivity platform for knowledge management with dynamic dashboards.
              </h2>
              <p className="text-white-50 md:text-xl">
                Built using React, Node.js, Express, MongoDB, and TypeScript with a scalable REST based architecture.
              </p>
            </div>
          </div>

          <div className="project-list-wrapper overflow-hidden">
            <div className="project" ref={mindRef}>
              <div className="image-wrapper bg-[#FFEFDB]">
                <a href="https://github.com/ArGha-03/sketcha/" target="_blank" rel="noopener noreferrer">
                  <img src="/images/project2.png" alt="Skecha App Interface"
                  />
                </a>
              </div>
              <h2>Real Time Collaborative Whiteboard</h2>
            </div>

            <div className="project" ref={chatRef}>
              <div className="image-wrapper bg-[#FFE7EB] p-6">
                <a href="https://github.com/ArGha-03/CHAT-APPLICATION" target="_blank" rel="noopener noreferrer">
                  <img src="/images/project3.png" alt="Chat Application" />
                </a>
              </div>
              <h2>Real Time Chat Application</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;