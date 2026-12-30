import { PhoneFold } from "@/components/ui/phone-fold";
import aboutData from "@/data/about.json";
import { useContent } from "@/lib/contentClient";

const About = () => {
  const { value: data } = useContent<typeof aboutData>("about", aboutData);
  const { personal } = data;
  return (
    <section id="about" className="py-10 md:py-14" aria-labelledby="about-heading">
      <div className="container mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:gap-14">
        <div className="self-center overflow-hidden rounded-3xl bg-muted">
          <img src="/theme/campus.jpg" alt="Md. Abu Sufyan in front of the Department of Computer Science and Engineering, RUET" loading="lazy" className="block h-[320px] md:h-[400px] w-full object-cover object-[50%_40%]" />
        </div>
        <div className="space-y-5 self-center leading-relaxed">
          <h2 id="about-heading" className="text-3xl font-bold md:text-4xl">About me</h2>
          <p className="text-base sm:text-lg">
                  I am <span className="font-bold text-primary">{personal.name}</span>, a {personal.degree} graduate from {personal.university}. My expertise centers on <span className="text-primary font-semibold">Machine Learning</span>, <span className="text-primary font-semibold">Deep Learning</span>, and <span className="text-accent font-semibold">Artificial Intelligence</span>—with research in sentiment analysis, time-series forecasting and explainable intrusion detection.
                </p>

                <PhoneFold className="space-y-4 sm:space-y-6" more="Read more" less="Show less">
                <p className="text-base text-muted-foreground">
                  Throughout my academic journey, I've engaged in research that bridges theory and practice, contributing to projects that address real-world challenges. My passion lies in leveraging AI to build innovative solutions that make a tangible impact.
                </p>

                <p className="text-base text-muted-foreground">
                  As a Junior Software Engineer at Scalius Labs, AI instructor and research assistant, I connect practical software development with research and education. I also support RUET IoT Club as Alumni Affairs Advisor after my presidency ended in June 2026. My career goals include further study and collaborative research in explainable and trustworthy AI.
                </p>
                </PhoneFold>
        </div>
      </div>
    </section>
  );
};

export default About;
