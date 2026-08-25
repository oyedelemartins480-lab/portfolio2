import React, { useState, useEffect } from 'react';
import { AccentTheme } from './types';
import { MILESTONES } from './data/storyData';
import { StoryThread } from './components/StoryThread';
import { StoryHUD } from './components/StoryHUD';
import { IntroScene } from './components/IntroScene';
import { OriginScene } from './components/OriginScene';
import { MilestoneScene } from './components/MilestoneScene';
import { SkillsConstellation } from './components/SkillsConstellation';
import { CurrentChapterScene } from './components/CurrentChapterScene';
import { ContactScene } from './components/ContactScene';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [currentTheme, setCurrentTheme] = useState<AccentTheme>('cyan');
  const [isResumeModalOpen, setIsResumeModalOpen] = useState<boolean>(false);

  // Scroll to origin scene on "Begin the Journey"
  const handleExploreClick = () => {
    const originSection = document.getElementById('origin');
    if (originSection) {
      originSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll back to top on "Restart Chronicle"
  const handleRestartStory = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#0F1113] text-[#F8FAFC] selection:bg-blue-500/20 selection:text-blue-300 antialiased">
      {/* Background Visual Thread & Ambient Starfield */}
      <StoryThread theme={currentTheme} />

      {/* Persistent Navigation Header & HUD */}
      <StoryHUD
        currentTheme={currentTheme}
        onThemeChange={setCurrentTheme}
        onOpenResumeModal={() => setIsResumeModalOpen(true)}
      />

      {/* Main Scroll Narrative Canvas */}
      <main className="relative z-10">
        {/* Scene 1: Prologue & Identity */}
        <IntroScene 
          theme={currentTheme} 
          onExploreClick={handleExploreClick} 
        />

        {/* Scene 2: Origin Story (2017) */}
        <OriginScene theme={currentTheme} />

        {/* Scene 3, 4, 5: Chronological Milestone Chapters */}
        <div className="flex flex-col gap-12 sm:gap-20">
          {MILESTONES.map((milestone, idx) => (
            <MilestoneScene
              key={milestone.id}
              milestone={milestone}
              theme={currentTheme}
              index={idx}
            />
          ))}
        </div>

        {/* Scene 6: Skills Arsenal & Constellation */}
        <SkillsConstellation theme={currentTheme} />

        {/* Scene 7: Current Chapter (The Horizon • 2026+) */}
        <CurrentChapterScene theme={currentTheme} />

        {/* Scene 8: Epilogue / Contact & CTA */}
        <ContactScene
          theme={currentTheme}
          onOpenResumeModal={() => setIsResumeModalOpen(true)}
          onRestartStory={handleRestartStory}
        />
      </main>

      {/* Full Curriculum Vitae Printable Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
        theme={currentTheme}
      />
    </div>
  );
}
