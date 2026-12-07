// Code written by Pranav Durai
import SectionHeading from "./SectionHeading";

const About = () => {
  return (
    <section id="about" aria-label="About Pranav Durai" className="py-10">
      <SectionHeading title="About" />
      <div className="space-y-4 text-[15px] leading-[1.85] text-primary/85 dark:text-dark-text/85 font-sans">
        <p>
          While my ancestors crafted with metal and fire, I found my medium in building autonomous systems. The tools changed, but the desire to build from scratch remained the same.
        </p>
        <p>
          I started low in the stack, with kernels, operating systems and embedded firmware. Today I work all the way from hardware to foundation models, building systems that have to hold up outside the lab on Earth or on another planet.
        </p>
      </div>
    </section>
  );
};

export default About;
