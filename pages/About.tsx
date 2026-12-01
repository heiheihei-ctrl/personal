import React from 'react';
import avatar from '../assets/avatar.jpg';
import { useI18n } from '../i18n';

const About: React.FC = () => {
  const { m } = useI18n();
  const about = m.about;

  const withHighlight = (text: string, highlight: string) => {
    if (!highlight || !text.includes(highlight)) return text;
    const [before, after] = text.split(highlight);
    return (
      <>
        {before}
        <span className="studio-accent font-semibold">{highlight}</span>
        {after}
      </>
    );
  };

  return (
    <main className="studio-about max-w-6xl mx-auto px-4 py-12 sm:py-16 lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Sidebar: Basic Info */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24 space-y-8">
            <div className="mx-auto w-1/2 lg:w-full studio-panel p-2 rounded-xl border studio-line overflow-hidden">
              <img src={avatar} alt={about.name} className="w-full aspect-square object-cover rounded-xl" />
            </div>

            <div className="space-y-6 studio-panel p-6 rounded-xl border studio-line shadow-sm">
              <div>
                <h1 className="text-3xl font-extrabold studio-heading">{about.name}</h1>
                <p className="studio-accent font-medium mt-1">{about.role}</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center text-sm studio-copy">
                  <span className="w-8 flex justify-center text-lg">📞</span>
                  <span>+86 19154916318</span>
                </div>
                <div className="flex items-center text-sm studio-copy">
                  <span className="w-8 flex justify-center text-lg">📧</span>
                  <span>19154916318@163.com</span>
                </div>
                <div className="flex items-center text-sm studio-copy">
                  <span className="w-8 flex justify-center text-lg">🎂</span>
                  <span>2003.09.19</span>
                </div>
              </div>

              <div className="pt-4 border-t studio-line">
                <h3 className="text-xs font-bold studio-muted uppercase tracking-widest mb-3">{about.certsTitle}</h3>
                <div className="flex flex-wrap gap-2">
                  {about.certs.map((cert) => (
                    <span key={cert} className="px-2 py-1 studio-tint studio-copy text-[10px] font-bold rounded">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="lg:col-span-8 space-y-12">
          {/* Summary */}
          <section>
            <h2 className="text-2xl font-bold studio-heading mb-6 flex items-center">
              <span className="w-8 h-1 studio-accent-fill mr-3"></span>
              {about.summaryTitle}
            </h2>
            <div className="studio-copy leading-relaxed text-base sm:text-lg space-y-4">
              {about.summary.map((paragraph, i) => (
                <p key={i}>
                  {paragraph.pre}
                  {paragraph.highlight ? (
                    <span className="studio-accent font-semibold">{paragraph.highlight}</span>
                  ) : null}
                  {paragraph.post}
                </p>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section>
            <h2 className="text-2xl font-bold studio-heading mb-8 flex items-center">
              <span className="w-8 h-1 studio-accent-fill mr-3"></span>
              {about.experienceTitle}
            </h2>
            <div className="space-y-10">
              {about.jobs.map((job, index) => (
                <div key={job.company} className="relative pl-7 sm:pl-8 border-l-2 studio-line">
                  <div
                    className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-4 studio-dot-edge ${
                      index === 0 ? 'studio-accent-fill' : 'studio-dot'
                    }`}
                  ></div>
                  <div className="flex flex-col md:flex-row md:justify-between gap-1 mb-2">
                    <h3 className="text-lg sm:text-xl font-bold studio-heading">{job.company}</h3>
                    <span className={`${index === 0 ? 'studio-accent' : 'studio-muted'} font-semibold whitespace-nowrap`}>
                      {job.period}
                    </span>
                  </div>
                  <p className="studio-muted font-medium mb-3 italic">
                    {job.role}
                    {job.site ? (
                      <>
                        {' · '}
                        <a href={job.site} target="_blank" rel="noopener noreferrer" className="studio-accent hover:underline not-italic">
                          {job.site.replace('https://', '')}
                        </a>
                      </>
                    ) : null}
                  </p>
                  <ul className="list-disc list-inside studio-copy space-y-2 text-sm">
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Awards */}
          <section>
            <h2 className="text-2xl font-bold studio-heading mb-6 flex items-center">
              <span className="w-8 h-1 studio-accent-fill mr-3"></span>
              {about.awardsTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {about.awards.map((item) => (
                <div key={item.title} className="studio-panel p-4 rounded-xl border studio-line flex justify-between items-center gap-4">
                  <div>
                    <h4 className="font-bold studio-heading text-sm">{item.title}</h4>
                    <p className="studio-accent text-xs font-bold mt-1">🏆 {item.award}</p>
                  </div>
                  <span className="studio-muted text-[10px] font-medium whitespace-nowrap">{item.date}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Tech Skills Deep Dive */}
          <section>
            <h2 className="text-2xl font-bold studio-heading mb-6 flex items-center">
              <span className="w-8 h-1 studio-accent-fill mr-3"></span>
              {about.skillsTitle}
            </h2>
            <div className="space-y-4">
              <div className="studio-panel p-6 rounded-xl border studio-line shadow-sm space-y-4">
                {about.skills.map((skill) => (
                  <div key={skill.title}>
                    <h4 className="text-sm font-bold studio-heading mb-2">{skill.title}</h4>
                    <p className="text-sm studio-copy leading-relaxed">{withHighlight(skill.text, skill.highlight)}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Education */}
          <section>
            <h2 className="text-2xl font-bold studio-heading mb-6 flex items-center">
              <span className="w-8 h-1 studio-accent-fill mr-3"></span>
              {about.educationTitle}
            </h2>
            <div className="studio-panel p-6 rounded-xl border studio-line shadow-sm space-y-4">
              {about.education.map((item) => (
                <div key={item.school} className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                  <span className="font-bold studio-heading text-base">{item.school}</span>
                  <div className="studio-muted text-sm sm:text-right">
                    <div>{item.major}</div>
                    <div>{item.period}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default About;
