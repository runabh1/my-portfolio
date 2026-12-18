import React from 'react';
import Section from './Section';
import AchievementCard from './AchievementCard';
import CertificateIcon from './icons/CertificateIcon';

const achievements = [
  {
    icon: CertificateIcon,
    title: 'Top 10 Finalist - SUVIDHA Challenge 2026',
    issuer: 'Centre for Development of Advanced Computing (C-DAC)',
    description: 'Recognized as a Top 10 finalist for the Smart City 2.0 initiative with Team Sideman.',
    year: '2026',
    url: '/images/ac1.png',
  },
  {
    icon: CertificateIcon,
    title: 'FIPI Energy Week 2026 Hackathon',
    issuer: 'FIPI Dibrugarh University Student Chapter',
    description: 'Organized the hackathon challenge under the supervision of faculty advisors and an esteemed panel of judges.',
    year: '2026',
    url: '/images/ac2.png',
  },
  {
    icon: CertificateIcon,
    title: 'Runner-up - Tigmaminds Hackathon 2026',
    issuer: 'Tigmaminds Guwahati',
    description: 'Runners-up at the Tigmaminds Hackathon organised by Tigmaminds Guwahati.',
    year: '2026',
    url: '/images/ac3.png',
  },
  {
    icon: CertificateIcon,
    title: 'Winner - GUenark SIH 1.0 Hackathon',
    issuer: 'GUenark SIH 1.0',
    year: '2025',
    url: 'https://ik.imagekit.io/0hygozmgt/WhatsApp%20Image%202026-05-15%20at%207.11.15%20PM.jpeg',
  },
  {
    icon: CertificateIcon,
    title: 'Hackathon winner',
    issuer: 'CTII Dibrugarh university',
    year: '2025',
    url: 'https://ik.imagekit.io/0hygozmgt/WhatsApp%20Image%202025-11-21%20at%203.45.25%20PM.jpeg',
  },
  {
    icon: CertificateIcon,
    title: 'Hackathon Participation',
    issuer: 'Hackathon Organizer',
    year: '2024',
    url: 'https://ik.imagekit.io/0hygozmgt/WhatsApp%20Image%202025-10-19%20at%203.58.23%20AM.jpeg?updatedAt=1760826881201',
  },
  {
    icon: CertificateIcon,
    title: 'Hackathon Participation',
    issuer: 'Hackathon Organizer',
    year: '2024',
    url: 'https://ik.imagekit.io/0hygozmgt/WhatsApp%20Image%202025-10-19%20at%203.58.06%20AM.jpeg?updatedAt=1760826881234',
  },
  {
    icon: CertificateIcon,
    title: 'Hackathon Participation',
    issuer: 'Hackathon Organizer',
    year: '2024',
    url: 'https://ik.imagekit.io/0hygozmgt/WhatsApp%20Image%202025-10-19%20at%203.58.50%20AM.jpeg?updatedAt=1760826881262',
  },
];


const Achievements: React.FC = () => {
  return (
    <Section id="achievements" title="Achievements & Certifications">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-8">
          {achievements.map((achievement, index) => (
            <AchievementCard key={index} achievement={achievement} />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Achievements;