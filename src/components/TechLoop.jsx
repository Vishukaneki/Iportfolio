import {
  FaJava,
  FaReact,
  FaNodeJs,
  FaGithub,
} from "react-icons/fa";
import {
  SiCplusplus,
  SiJavascript,
  SiPython,
  SiMongodb,
  SiMysql,
  SiPostman,
} from "react-icons/si";
const techStack = [
  { name: "Java", icon: <FaJava /> },
  { name: "C++", icon: <SiCplusplus /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "Python", icon: <SiPython /> },
  { name: "React", icon: <FaReact /> },
  { name: "Node.js", icon: <FaNodeJs /> },
  { name: "GitHub", icon: <FaGithub /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "MySQL", icon: <SiMysql /> },
  { name: "Postman", icon: <SiPostman /> },
];

export default function TechLoop() {
  return (
  <div id="projects" className="techstack-wrapper">
    <video
    className="tech-video-bg"
    src="/videos/burnin.mp4"
    autoPlay
    loop
    muted
    playsInline
  />
  <h1>TechStack</h1>
      <div className="logoloop logoloop--fade logoloop--scale-hover">

        {/* TOP LANE – Left to Right */}
        <div className="logoloop__track">
          {[1, 2].map(loop => (
            <ul className="logoloop__list" key={"left-" + loop}>
              {techStack.map((tech, i) => (
                <li className="logoloop__item" key={tech.name + i + loop}>
                  <span className="logoloop__node">
                    {tech.icon}
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>

        {/* BOTTOM LANE – Right to Left */}
        <div className="logoloop__track logoloop__track--right">
          {[1, 2].map(loop => (
            <ul className="logoloop__list" key={"right-" + loop}>
              {techStack.map((tech, i) => (
                <li className="logoloop__item" key={tech.name + i + loop + "r"}>
                  <span className="logoloop__node">
                    {tech.icon}
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
