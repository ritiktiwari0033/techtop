import React from 'react';
import Icon from '../../../components/AppIcon';

const AboutTab = ({ user }) => {
  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const InfoSection = ({ title, children, icon }) => (
    <div className="bg-card rounded-lg shadow-elevation-1 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Icon name={icon} size={20} className="text-primary" />
        <h3 className="text-lg font-heading font-semibold text-foreground">{title}</h3>
      </div>
      {children}
    </div>
  );

  const InfoItem = ({ label, value, icon }) => {
    if (!value) return null;
    
    return (
      <div className="flex items-center gap-3 py-2">
        <Icon name={icon} size={16} className="text-muted-foreground" />
        <div>
          <span className="text-sm text-muted-foreground">{label}:</span>
          <span className="ml-2 text-foreground">{value}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Personal Information */}
      <InfoSection title="Personal Information" icon="User">
        <div className="space-y-1">
          <InfoItem label="Full Name" value={user?.name} icon="User" />
          <InfoItem label="Email" value={user?.email} icon="Mail" />
          <InfoItem label="Phone" value={user?.phone} icon="Phone" />
          <InfoItem label="Date of Birth" value={user?.birthDate ? formatDate(user?.birthDate) : null} icon="Calendar" />
          <InfoItem label="Location" value={user?.location} icon="MapPin" />
          <InfoItem label="Joined" value={formatDate(user?.joinedAt)} icon="Clock" />
        </div>
      </InfoSection>
      {/* Educational Background */}
      {user?.education && user?.education?.length > 0 && (
        <InfoSection title="Educational Background" icon="GraduationCap">
          <div className="space-y-4">
            {user?.education?.map((edu, index) => (
              <div key={index} className="border-l-2 border-primary pl-4">
                <h4 className="font-medium text-foreground">{edu?.degree}</h4>
                <p className="text-muted-foreground">{edu?.institution}</p>
                <p className="text-sm text-muted-foreground">{edu?.year}</p>
                {edu?.description && (
                  <p className="text-sm text-foreground mt-1">{edu?.description}</p>
                )}
              </div>
            ))}
          </div>
        </InfoSection>
      )}
      {/* Professional Experience */}
      {user?.experience && user?.experience?.length > 0 && (
        <InfoSection title="Professional Experience" icon="Briefcase">
          <div className="space-y-4">
            {user?.experience?.map((exp, index) => (
              <div key={index} className="border-l-2 border-secondary pl-4">
                <h4 className="font-medium text-foreground">{exp?.position}</h4>
                <p className="text-muted-foreground">{exp?.company}</p>
                <p className="text-sm text-muted-foreground">{exp?.duration}</p>
                {exp?.description && (
                  <p className="text-sm text-foreground mt-1">{exp?.description}</p>
                )}
              </div>
            ))}
          </div>
        </InfoSection>
      )}
      {/* Skills & Expertise */}
      {user?.skills && user?.skills?.length > 0 && (
        <InfoSection title="Skills & Expertise" icon="Award">
          <div className="flex flex-wrap gap-2">
            {user?.skills?.map((skill, index) => (
              <span
                key={index}
                className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </InfoSection>
      )}
      {/* Subjects (for Teachers) */}
      {user?.role === 'teacher' && user?.subjects && user?.subjects?.length > 0 && (
        <InfoSection title="Teaching Subjects" icon="BookOpen">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {user?.subjects?.map((subject, index) => (
              <div key={index} className="flex items-center gap-2 p-3 bg-muted/30 rounded-lg">
                <Icon name="BookOpen" size={16} className="text-primary" />
                <span className="text-foreground">{subject}</span>
              </div>
            ))}
          </div>
        </InfoSection>
      )}
      {/* Social Links */}
      {user?.socialLinks && Object.keys(user?.socialLinks)?.length > 0 && (
        <InfoSection title="Social Links" icon="Link">
          <div className="space-y-2">
            {user?.socialLinks?.website && (
              <InfoItem label="Website" value={user?.socialLinks?.website} icon="Globe" />
            )}
            {user?.socialLinks?.linkedin && (
              <InfoItem label="LinkedIn" value={user?.socialLinks?.linkedin} icon="Linkedin" />
            )}
            {user?.socialLinks?.twitter && (
              <InfoItem label="Twitter" value={user?.socialLinks?.twitter} icon="Twitter" />
            )}
            {user?.socialLinks?.github && (
              <InfoItem label="GitHub" value={user?.socialLinks?.github} icon="Github" />
            )}
          </div>
        </InfoSection>
      )}
      {/* Score Breakdown */}
      {user?.scoreBreakdown && (
        <InfoSection title="Score Breakdown" icon="TrendingUp">
          <div className="space-y-3">
            {Object.entries(user?.scoreBreakdown)?.map(([subject, score]) => (
              <div key={subject} className="flex items-center justify-between">
                <span className="text-foreground">{subject}</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: `${Math.min((score / 100) * 100, 100)}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-primary">{score} pts</span>
                </div>
              </div>
            ))}
          </div>
        </InfoSection>
      )}
    </div>
  );
};

export default AboutTab;