'use client';
import LocalImage from './LocalImage';
import courseCertificate from '@/assets/ph-main-course-BaGJNvzk.png';

// Achievements as expandable cards. When opened, the certificate /
// course image sits LEFT and the text RIGHT (stacked on mobile) —
// the layout Tanvir asked for the Complete Web Development Course.
export default function Achievements({ items = [] }) {
  if (!items.length) return null;
  return (
    <div className="achievements">
      {items.map(achievement => {
        const isCourse = achievement.title?.toLowerCase().includes('complete web development course');
        return (
          <details key={achievement.id || achievement.title} className="achievement" data-reveal>
            <summary>
              <span className="mono">{isCourse ? 'Course' : 'Achievement'}</span>
              <b>{achievement.title}</b>
            </summary>
            <div className="achievement-body">
              <div className="achievement-media">
                <LocalImage type="achievements" id={achievement.id} title={achievement.title}
                  src={achievement.image || (isCourse ? courseCertificate.src : '')}
                  alt={`${achievement.title} certificate`} className="achievement-image" />
              </div>
              <div className="achievement-copy">
                <h3>{achievement.title}</h3>
                {achievement.description && <p>{achievement.description}</p>}
              </div>
            </div>
          </details>
        );
      })}
    </div>
  );
}
